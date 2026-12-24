import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import express from "express";
import { Server as SocketServer } from "socket.io";

import { db } from "./db/index.js";
import { seedDatabase } from "./seed.js";

const app = express();
const server = createServer(app);
const io = new SocketServer(server, {
    cors: { origin: process.env.TASKFLOW_WEB_ORIGIN || "http://localhost:5173" },
});
const port = Number(process.env.PORT || 3001);
const workspaceId = "ws-northstar";

seedDatabase();

app.use((request, response, next) => {
    const origin = request.headers.origin;
    const allowedOrigin = process.env.TASKFLOW_WEB_ORIGIN || "http://localhost:5173";
    if (origin === allowedOrigin || /^https?:\/\/localhost(:\d+)?$/.test(origin || "")) {
        response.setHeader("Access-Control-Allow-Origin", origin);
        response.setHeader("Vary", "Origin");
        response.setHeader("Access-Control-Allow-Headers", "Content-Type");
        response.setHeader("Access-Control-Allow-Methods", "GET,POST,PATCH,DELETE,OPTIONS");
    }
    if (request.method === "OPTIONS") return response.sendStatus(204);
    next();
});
app.use(express.json({ limit: "1mb" }));

const fail = (status, message) => Object.assign(new Error(message), { status });
const issueWithPeople = `
    SELECT issues.*,
        assignee.name AS assignee_name,
        assignee.email AS assignee_email,
        reporter.name AS reporter_name,
        projects.key AS project_key,
        (SELECT GROUP_CONCAT(labels.name, ',') FROM issue_labels
            JOIN labels ON labels.id = issue_labels.label_id
            WHERE issue_labels.issue_id = issues.id) AS label_names
    FROM issues
    LEFT JOIN users AS assignee ON assignee.id = issues.assignee_id
    LEFT JOIN users AS reporter ON reporter.id = issues.reporter_id
    LEFT JOIN projects ON projects.id = issues.project_id
`;

app.get("/api/health", (_request, response) => {
    response.json({ status: "ok", service: "taskflow-api" });
});

app.get("/api/bootstrap", (_request, response) => {
    const workspace = db.prepare("SELECT * FROM workspaces WHERE id = ?").get(workspaceId);
    const users = db.prepare("SELECT id, name, email, role, avatar FROM users WHERE workspace_id = ? ORDER BY name").all(workspaceId);
    const projects = db.prepare(`
        SELECT projects.*,
            (SELECT COUNT(*) FROM issues WHERE issues.project_id = projects.id) AS issue_count,
            (SELECT COUNT(*) FROM issues WHERE issues.project_id = projects.id AND issues.status = 'done') AS completed_count,
            (SELECT name FROM sprints WHERE sprints.project_id = projects.id AND status = 'active' LIMIT 1) AS active_sprint_name
        FROM projects WHERE workspace_id = ? ORDER BY name
    `).all(workspaceId);
    const activeSprint = db.prepare("SELECT * FROM sprints WHERE status = 'active' ORDER BY start_date DESC LIMIT 1").get();
    const activity = db.prepare(`
        SELECT activity_events.*, users.name AS actor_name, projects.key AS project_key
        FROM activity_events
        LEFT JOIN users ON users.id = activity_events.actor_id
        LEFT JOIN projects ON projects.id = activity_events.project_id
        WHERE activity_events.workspace_id = ? ORDER BY created_at DESC LIMIT 8
    `).all(workspaceId);
    response.json({ workspace, users, projects, activeSprint, activity });
});

app.get("/api/users", (_request, response) => {
    response.json(db.prepare("SELECT id, name, email, role, avatar FROM users WHERE workspace_id = ? ORDER BY name").all(workspaceId));
});

app.post("/api/users", (request, response, next) => {
    try {
        const name = String(request.body.name || "").trim();
        const email = String(request.body.email || "").trim().toLowerCase();
        const role = request.body.role || "member";
        if (name.length < 2 || name.length > 80) throw fail(400, "Name must be 2–80 characters.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw fail(400, "Enter a valid email address.");
        if (!["admin", "manager", "member", "viewer"].includes(role)) throw fail(400, "Role is invalid.");
        const id = `usr-${randomUUID()}`;
        db.prepare("INSERT INTO users (id, workspace_id, name, email, role) VALUES (?, ?, ?, ?, ?)").run(id, workspaceId, name, email, role);
        const user = db.prepare("SELECT id, name, email, role, avatar FROM users WHERE id = ?").get(id);
        io.emit("team:updated", { action: "member-added", user });
        response.status(201).json(user);
    } catch (error) {
        next(error.code === "SQLITE_CONSTRAINT_UNIQUE" ? fail(409, "A team member with that email already exists.") : error);
    }
});

app.patch("/api/users/:userId", (request, response, next) => {
    try {
        const user = db.prepare("SELECT id FROM users WHERE id = ? AND workspace_id = ?").get(request.params.userId, workspaceId);
        if (!user) throw fail(404, "Team member not found.");
        const role = request.body.role;
        if (!["admin", "manager", "member", "viewer"].includes(role)) throw fail(400, "Role is invalid.");
        db.prepare("UPDATE users SET role = ? WHERE id = ?").run(role, user.id);
        const updated = db.prepare("SELECT id, name, email, role, avatar FROM users WHERE id = ?").get(user.id);
        io.emit("team:updated", { action: "role-changed", user: updated });
        response.json(updated);
    } catch (error) {
        next(error);
    }
});

app.post("/api/demo/reset", (_request, response, next) => {
    try {
        db.prepare("DELETE FROM workspaces WHERE id = ?").run(workspaceId);
        seedDatabase();
        const workspace = db.prepare("SELECT id, name, slug FROM workspaces WHERE id = ?").get(workspaceId);
        io.emit("workspace:reset", { workspaceId });
        response.json({ ok: true, workspace });
    } catch (error) {
        next(error);
    }
});

app.get("/api/projects", (_request, response) => {
    response.json(db.prepare(`
        SELECT projects.*,
            users.name AS lead_name,
            (SELECT COUNT(*) FROM issues WHERE issues.project_id = projects.id) AS issue_count,
            (SELECT COUNT(*) FROM issues WHERE issues.project_id = projects.id AND issues.status = 'done') AS completed_count
        FROM projects LEFT JOIN users ON users.id = projects.lead_id
        WHERE projects.workspace_id = ? ORDER BY projects.updated_at DESC, projects.name
    `).all(workspaceId));
});

app.post("/api/projects", (request, response, next) => {
    try {
        const { key, name, description = "", leadId = null, color = "#2563eb" } = request.body;
        const normalizedKey = String(key || "").trim().toUpperCase();
        const normalizedName = String(name || "").trim();
        if (!/^[A-Z][A-Z0-9]{1,7}$/.test(normalizedKey)) throw fail(400, "Project key must be 2–8 letters or numbers.");
        if (normalizedName.length < 2 || normalizedName.length > 80) throw fail(400, "Project name must be 2–80 characters.");
        const id = `prj-${randomUUID()}`;
        db.prepare("INSERT INTO projects (id, workspace_id, key, name, description, lead_id, color) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .run(id, workspaceId, normalizedKey, normalizedName, String(description).slice(0, 1000), leadId, color);
        const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(id);
        io.emit("project:created", project);
        response.status(201).json(project);
    } catch (error) {
        next(error.code === "SQLITE_CONSTRAINT_UNIQUE" ? fail(409, "That project key is already in use.") : error);
    }
});

app.patch("/api/projects/:projectId", (request, response, next) => {
    try {
        const current = db.prepare("SELECT * FROM projects WHERE id = ? AND workspace_id = ?").get(request.params.projectId, workspaceId);
        if (!current) throw fail(404, "Project not found.");
        const allowed = { name: "name", description: "description", status: "status", leadId: "lead_id", color: "color" };
        const updates = Object.entries(allowed).filter(([key]) => request.body[key] !== undefined);
        if (updates.length) {
            const values = updates.map(([key]) => request.body[key]);
            const assignments = updates.map(([, column]) => `${column} = ?`);
            db.prepare(`UPDATE projects SET ${assignments.join(", ")}, updated_at = datetime('now') WHERE id = ?`).run(...values, current.id);
        }
        const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(current.id);
        io.emit("project:updated", project);
        response.json(project);
    } catch (error) {
        next(error);
    }
});

app.get("/api/projects/:projectId/sprints", (request, response) => {
    response.json(db.prepare(`
        SELECT sprints.*,
            (SELECT COUNT(*) FROM issues WHERE issues.sprint_id = sprints.id) AS issue_count,
            (SELECT COUNT(*) FROM issues WHERE issues.sprint_id = sprints.id AND issues.status = 'done') AS completed_count
        FROM sprints WHERE project_id = ? ORDER BY created_at DESC
    `).all(request.params.projectId));
});

app.post("/api/projects/:projectId/sprints", (request, response, next) => {
    try {
        const project = db.prepare("SELECT id FROM projects WHERE id = ? AND workspace_id = ?").get(request.params.projectId, workspaceId);
        if (!project) throw fail(404, "Project not found.");
        const name = String(request.body.name || "").trim();
        if (name.length < 2 || name.length > 80) throw fail(400, "Sprint name must be 2–80 characters.");
        const id = `spr-${randomUUID()}`;
        db.prepare("INSERT INTO sprints (id, project_id, name, goal, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?)")
            .run(id, project.id, name, String(request.body.goal || "").slice(0, 500), request.body.startDate || null, request.body.endDate || null);
        const sprint = db.prepare("SELECT * FROM sprints WHERE id = ?").get(id);
        io.emit("sprint:created", sprint);
        response.status(201).json(sprint);
    } catch (error) {
        next(error);
    }
});

app.patch("/api/sprints/:sprintId", (request, response, next) => {
    try {
        const sprint = db.prepare("SELECT * FROM sprints WHERE id = ?").get(request.params.sprintId);
        if (!sprint) throw fail(404, "Sprint not found.");
        const updates = { status: request.body.status, goal: request.body.goal, start_date: request.body.startDate, end_date: request.body.endDate };
        const entries = Object.entries(updates).filter(([, value]) => value !== undefined);
        if (entries.some(([key, value]) => key === "status" && !["planned", "active", "completed"].includes(value))) {
            throw fail(400, "Sprint status is invalid.");
        }
        if (entries.length) {
            const assignments = entries.map(([key]) => `${key} = ?`);
            db.prepare(`UPDATE sprints SET ${assignments.join(", ")}, updated_at = datetime('now') WHERE id = ?`)
                .run(...entries.map(([, value]) => value), sprint.id);
        }
        const updated = db.prepare("SELECT * FROM sprints WHERE id = ?").get(sprint.id);
        io.emit("sprint:updated", updated);
        response.json(updated);
    } catch (error) {
        next(error);
    }
});

app.get("/api/issues", (request, response) => {
    const { projectId, status, sprintId, assigneeId, search } = request.query;
    const where = ["issues.project_id IN (SELECT id FROM projects WHERE workspace_id = ?)"];
    const values = [workspaceId];
    if (projectId) { where.push("issues.project_id = ?"); values.push(projectId); }
    if (status) { where.push("issues.status = ?"); values.push(status); }
    if (sprintId === "backlog") where.push("issues.sprint_id IS NULL");
    else if (sprintId) { where.push("issues.sprint_id = ?"); values.push(sprintId); }
    if (assigneeId) { where.push("issues.assignee_id = ?"); values.push(assigneeId); }
    if (search) { where.push("(issues.title LIKE ? OR issues.issue_key LIKE ?)"); values.push(`%${search}%`, `%${search}%`); }
    response.json(db.prepare(`${issueWithPeople} WHERE ${where.join(" AND ")} ORDER BY issues.position, issues.created_at DESC`).all(...values));
});

app.get("/api/issues/:issueId", (request, response, next) => {
    const issue = db.prepare(`${issueWithPeople} WHERE issues.id = ? OR issues.issue_key = ?`).get(request.params.issueId, request.params.issueId);
    if (!issue) return next(fail(404, "Issue not found."));
    const labels = db.prepare("SELECT labels.* FROM labels JOIN issue_labels ON issue_labels.label_id = labels.id WHERE issue_labels.issue_id = ?").all(issue.id);
    response.json({ ...issue, labels });
});

app.post("/api/issues", (request, response, next) => {
    try {
        const { projectId, title, type = "task", priority = "medium", assigneeId = null, reporterId = "usr-ashish", description = "", storyPoints = null, sprintId = null } = request.body;
        const project = db.prepare("SELECT id, key FROM projects WHERE id = ? AND workspace_id = ?").get(projectId, workspaceId);
        if (!project) throw fail(404, "Project not found.");
        const normalizedTitle = String(title || "").trim();
        if (normalizedTitle.length < 3 || normalizedTitle.length > 180) throw fail(400, "Issue title must be 3–180 characters.");
        const validTypes = ["epic", "story", "task", "bug", "spike"];
        const validPriorities = ["lowest", "low", "medium", "high", "highest"];
        if (!validTypes.includes(type) || !validPriorities.includes(priority)) throw fail(400, "Issue type or priority is invalid.");
        const nextNumber = db.prepare("SELECT COALESCE(MAX(CAST(SUBSTR(issue_key, INSTR(issue_key, '-') + 1) AS INTEGER)), 100) + 1 AS next FROM issues WHERE project_id = ?").get(projectId).next;
        const id = `iss-${randomUUID()}`;
        const key = `${project.key}-${nextNumber}`;
        db.prepare("INSERT INTO issues (id, project_id, sprint_id, issue_key, title, description, type, priority, assignee_id, reporter_id, story_points) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)")
            .run(id, projectId, sprintId, key, normalizedTitle, String(description).slice(0, 10000), type, priority, assigneeId, reporterId, storyPoints);
        db.prepare("INSERT INTO activity_events (id, workspace_id, actor_id, project_id, issue_id, event_type, summary) VALUES (?, ?, ?, ?, ?, ?, ?)")
            .run(`evt-${randomUUID()}`, workspaceId, reporterId, projectId, id, "issue.created", `Created ${key}: ${normalizedTitle}`);
        const issue = db.prepare(`${issueWithPeople} WHERE issues.id = ?`).get(id);
        io.emit("issue:created", issue);
        response.status(201).json(issue);
    } catch (error) {
        next(error);
    }
});

app.patch("/api/issues/:issueId", (request, response, next) => {
    try {
        const issue = db.prepare("SELECT * FROM issues WHERE id = ? OR issue_key = ?").get(request.params.issueId, request.params.issueId);
        if (!issue) throw fail(404, "Issue not found.");
        const allowed = {
            title: "title", description: "description", type: "type", status: "status", priority: "priority",
            assigneeId: "assignee_id", reporterId: "reporter_id", storyPoints: "story_points", dueDate: "due_date",
            sprintId: "sprint_id", position: "position",
        };
        const entries = Object.entries(allowed).filter(([key]) => request.body[key] !== undefined);
        if (entries.some(([key, value]) => key === "status" && !["backlog", "todo", "in_progress", "review", "done"].includes(request.body[value]))) {
            throw fail(400, "Issue status is invalid.");
        }
        if (entries.length) {
            const assignments = entries.map(([, column]) => `${column} = ?`);
            db.prepare(`UPDATE issues SET ${assignments.join(", ")}, updated_at = datetime('now') WHERE id = ?`)
                .run(...entries.map(([key]) => request.body[key]), issue.id);
            const changed = entries.map(([key]) => key).join(", ");
            db.prepare("INSERT INTO activity_events (id, workspace_id, actor_id, project_id, issue_id, event_type, summary) VALUES (?, ?, ?, ?, ?, ?, ?)")
                .run(`evt-${randomUUID()}`, workspaceId, request.body.actorId || "usr-ashish", issue.project_id, issue.id, "issue.updated", `Updated ${issue.issue_key} (${changed})`);
        }
        const updated = db.prepare(`${issueWithPeople} WHERE issues.id = ?`).get(issue.id);
        io.emit("issue:updated", updated);
        response.json(updated);
    } catch (error) {
        next(error);
    }
});

app.delete("/api/issues/:issueId", (request, response, next) => {
    const issue = db.prepare("SELECT * FROM issues WHERE id = ? OR issue_key = ?").get(request.params.issueId, request.params.issueId);
    if (!issue) return next(fail(404, "Issue not found."));
    db.prepare("DELETE FROM issues WHERE id = ?").run(issue.id);
    io.emit("issue:deleted", { id: issue.id, issueKey: issue.issue_key });
    response.sendStatus(204);
});

app.get("/api/issues/:issueId/activity", (request, response, next) => {
    const issue = db.prepare("SELECT id FROM issues WHERE id = ? OR issue_key = ?").get(request.params.issueId, request.params.issueId);
    if (!issue) return next(fail(404, "Issue not found."));
    response.json(db.prepare(`
        SELECT activity_events.*, users.name AS actor_name
        FROM activity_events LEFT JOIN users ON users.id = activity_events.actor_id
        WHERE issue_id = ? ORDER BY created_at DESC
    `).all(issue.id));
});

app.get("/api/issues/:issueId/comments", (request, response, next) => {
    const issue = db.prepare("SELECT id FROM issues WHERE id = ? OR issue_key = ?").get(request.params.issueId, request.params.issueId);
    if (!issue) return next(fail(404, "Issue not found."));
    response.json(db.prepare("SELECT comments.*, users.name AS author_name FROM comments LEFT JOIN users ON users.id = comments.author_id WHERE issue_id = ? ORDER BY created_at").all(issue.id));
});

app.post("/api/issues/:issueId/comments", (request, response, next) => {
    try {
        const issue = db.prepare("SELECT * FROM issues WHERE id = ? OR issue_key = ?").get(request.params.issueId, request.params.issueId);
        if (!issue) throw fail(404, "Issue not found.");
        const body = String(request.body.body || "").trim();
        if (!body || body.length > 5000) throw fail(400, "Comment must be between 1 and 5,000 characters.");
        const comment = { id: `cmt-${randomUUID()}`, issue_id: issue.id, author_id: request.body.authorId || "usr-ashish", body };
        db.prepare("INSERT INTO comments (id, issue_id, author_id, body) VALUES (@id, @issue_id, @author_id, @body)").run(comment);
        const saved = db.prepare("SELECT comments.*, users.name AS author_name FROM comments LEFT JOIN users ON users.id = comments.author_id WHERE comments.id = ?").get(comment.id);
        io.emit("comment:created", { issueId: issue.id, comment: saved });
        response.status(201).json(saved);
    } catch (error) {
        next(error);
    }
});

app.get("/api/activity", (request, response) => {
    const limit = Math.min(50, Math.max(1, Number(request.query.limit) || 12));
    response.json(db.prepare(`
        SELECT activity_events.*, users.name AS actor_name, projects.key AS project_key
        FROM activity_events
        LEFT JOIN users ON users.id = activity_events.actor_id
        LEFT JOIN projects ON projects.id = activity_events.project_id
        WHERE activity_events.workspace_id = ? ORDER BY created_at DESC LIMIT ?
    `).all(workspaceId, limit));
});

app.use((error, _request, response, next) => {
    if (response.headersSent) return next(error);
    console.error(error);
    const status = error.status || (error.code?.startsWith("SQLITE_CONSTRAINT") ? 400 : 500);
    response.status(status).json({ error: error.message || "Unexpected server error." });
});

io.on("connection", (socket) => {
    socket.emit("connected", { ok: true });
});

server.listen(port, () => {
    console.log(`Taskflow API listening on http://localhost:${port}`);
});
