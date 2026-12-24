import { createSeedData } from "../data/seed.js";
import { publishRealtimeEvent } from "./realtime.js";

const STORAGE_KEY = "taskflow-demo-data-v1";
let memoryState;

const clone = (value) => JSON.parse(JSON.stringify(value));
const now = () => new Date().toISOString().slice(0, 19).replace("T", " ");
const id = (prefix) => `${prefix}-${globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(16).slice(2)}`}`;
const fail = (message) => { throw new Error(message); };

const readState = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            memoryState = JSON.parse(stored);
            return memoryState;
        }
    } catch {
        // Keep an in-memory demo when browser storage is unavailable.
    }
    memoryState ||= createSeedData();
    return memoryState;
};

const writeState = (state) => {
    memoryState = state;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
        // Changes remain available for this browser session.
    }
};

const personFor = (state, personId) => state.users.find((user) => user.id === personId);
const projectFor = (state, projectId) => state.projects.find((project) => project.id === projectId);
const issueFor = (state, issueId) => state.issues.find((issue) => issue.id === issueId || issue.issue_key === issueId);

const projectView = (state, project) => {
    const related = state.issues.filter((issue) => issue.project_id === project.id);
    return {
        ...project,
        lead_name: personFor(state, project.lead_id)?.name || null,
        issue_count: related.length,
        completed_count: related.filter((issue) => issue.status === "done").length,
    };
};

const sprintView = (state, sprint) => {
    const related = state.issues.filter((issue) => issue.sprint_id === sprint.id);
    return {
        ...sprint,
        issue_count: related.length,
        completed_count: related.filter((issue) => issue.status === "done").length,
    };
};

const issueView = (state, issue, withLabels = false) => ({
    ...issue,
    assignee_name: personFor(state, issue.assignee_id)?.name || null,
    assignee_email: personFor(state, issue.assignee_id)?.email || null,
    reporter_name: personFor(state, issue.reporter_id)?.name || null,
    project_key: projectFor(state, issue.project_id)?.key || null,
    label_names: state.labels.filter((label) => label.issue_ids?.includes(issue.id)).map((label) => label.name).join(",") || null,
    ...(withLabels ? { labels: state.labels.filter((label) => label.issue_ids?.includes(issue.id)) } : {}),
});

const activityView = (state, event) => ({
    ...event,
    actor_name: personFor(state, event.actor_id)?.name || null,
    project_key: projectFor(state, event.project_id)?.key || null,
});

const addActivity = (state, { actorId = "usr-ashish", projectId, issueId = null, eventType, summary }) => {
    const event = {
        id: id("evt"), workspace_id: state.workspace.id, actor_id: actorId,
        project_id: projectId, issue_id: issueId, event_type: eventType,
        summary, created_at: now(),
    };
    state.activity.unshift(event);
    return event;
};

const updateIssueFields = (issue, values) => {
    const mapping = {
        assigneeId: "assignee_id", reporterId: "reporter_id", storyPoints: "story_points",
        dueDate: "due_date", sprintId: "sprint_id",
    };
    Object.entries(values).forEach(([key, value]) => {
        issue[mapping[key] || key] = value;
    });
    issue.updated_at = now();
};

export const api = {
    async health() {
        return { status: "ok", service: "taskflow-browser-demo" };
    },

    async bootstrap() {
        const state = readState();
        const activeSprint = state.sprints.filter((sprint) => sprint.status === "active").sort((a, b) => b.start_date?.localeCompare(a.start_date || "") || 0)[0] || null;
        return clone({
            workspace: state.workspace,
            users: state.users,
            projects: state.projects.map((project) => projectView(state, project)),
            activeSprint,
            activity: state.activity.slice(0, 8).map((event) => activityView(state, event)),
        });
    },

    async users() {
        return clone(readState().users);
    },

    async createUser(values) {
        const state = clone(readState());
        const name = String(values.name || "").trim();
        const email = String(values.email || "").trim().toLowerCase();
        if (name.length < 2 || name.length > 80) fail("Name must be 2–80 characters.");
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) fail("Enter a valid email address.");
        if (state.users.some((user) => user.email.toLowerCase() === email)) fail("A team member with that email already exists.");
        const user = { id: id("usr"), name, email, role: values.role || "member", avatar: null };
        state.users.push(user);
        writeState(state);
        publishRealtimeEvent("team:updated", { action: "member-added", user });
        return clone(user);
    },

    async updateUser(userId, values) {
        const state = clone(readState());
        const user = state.users.find((item) => item.id === userId);
        if (!user) fail("Team member not found.");
        if (!["admin", "manager", "member", "viewer"].includes(values.role)) fail("Role is invalid.");
        user.role = values.role;
        writeState(state);
        publishRealtimeEvent("team:updated", { action: "role-changed", user });
        return clone(user);
    },

    async resetDemo() {
        const state = createSeedData();
        writeState(state);
        publishRealtimeEvent("workspace:reset", { workspaceId: state.workspace.id });
        return { ok: true, workspace: clone(state.workspace) };
    },

    async projects() {
        const state = readState();
        return clone([...state.projects].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).map((project) => projectView(state, project)));
    },

    async createProject(values) {
        const state = clone(readState());
        const key = String(values.key || "").trim().toUpperCase();
        const name = String(values.name || "").trim();
        if (!/^[A-Z][A-Z0-9]{1,7}$/.test(key)) fail("Project key must be 2–8 letters or numbers.");
        if (name.length < 2 || name.length > 80) fail("Project name must be 2–80 characters.");
        if (state.projects.some((project) => project.key === key)) fail("That project key is already in use.");
        const project = {
            id: id("prj"), workspace_id: state.workspace.id, key, name,
            description: String(values.description || "").slice(0, 1000),
            status: "active", color: values.color || "#2563eb", lead_id: values.leadId || null,
            created_at: now(), updated_at: now(),
        };
        state.projects.push(project);
        writeState(state);
        publishRealtimeEvent("project:created", project);
        return clone(project);
    },

    async updateProject(projectId, values) {
        const state = clone(readState());
        const project = projectFor(state, projectId);
        if (!project) fail("Project not found.");
        const mapping = { leadId: "lead_id" };
        Object.entries(values).forEach(([key, value]) => { project[mapping[key] || key] = value; });
        project.updated_at = now();
        writeState(state);
        publishRealtimeEvent("project:updated", project);
        return clone(project);
    },

    async issues(filters = {}) {
        const state = readState();
        const search = String(filters.search || "").toLowerCase();
        const result = state.issues.filter((issue) => {
            if (filters.projectId && issue.project_id !== filters.projectId) return false;
            if (filters.status && issue.status !== filters.status) return false;
            if (filters.sprintId === "backlog" && issue.sprint_id) return false;
            if (filters.sprintId && filters.sprintId !== "backlog" && issue.sprint_id !== filters.sprintId) return false;
            if (filters.assigneeId && issue.assignee_id !== filters.assigneeId) return false;
            return !search || `${issue.title} ${issue.issue_key}`.toLowerCase().includes(search);
        }).sort((a, b) => a.position - b.position || b.created_at.localeCompare(a.created_at));
        return clone(result.map((issue) => issueView(state, issue)));
    },

    async issue(issueId) {
        const state = readState();
        const issue = issueFor(state, issueId);
        if (!issue) fail("Issue not found.");
        return clone(issueView(state, issue, true));
    },

    async createIssue(values) {
        const state = clone(readState());
        const project = projectFor(state, values.projectId);
        const title = String(values.title || "").trim();
        if (!project) fail("Project not found.");
        if (title.length < 3 || title.length > 180) fail("Issue title must be 3–180 characters.");
        const nextNumber = state.issues.filter((issue) => issue.project_id === project.id).reduce((max, issue) => Math.max(max, Number(issue.issue_key.split("-").at(-1)) || 100), 100) + 1;
        const issue = {
            id: id("iss"), project_id: project.id, sprint_id: values.sprintId || null,
            issue_key: `${project.key}-${nextNumber}`, title,
            description: String(values.description || "").slice(0, 10000),
            type: values.type || "task", status: "backlog", priority: values.priority || "medium",
            assignee_id: values.assigneeId || null, reporter_id: values.reporterId || "usr-ashish",
            story_points: values.storyPoints ?? null, due_date: null, position: state.issues.length,
            created_at: now(), updated_at: now(),
        };
        state.issues.push(issue);
        addActivity(state, { actorId: issue.reporter_id, projectId: project.id, issueId: issue.id, eventType: "issue.created", summary: `Created ${issue.issue_key}: ${title}` });
        writeState(state);
        const result = issueView(state, issue);
        publishRealtimeEvent("issue:created", result);
        return clone(result);
    },

    async updateIssue(issueId, values) {
        const state = clone(readState());
        const issue = issueFor(state, issueId);
        if (!issue) fail("Issue not found.");
        updateIssueFields(issue, values);
        const fields = Object.keys(values).join(", ");
        addActivity(state, { actorId: values.actorId || "usr-ashish", projectId: issue.project_id, issueId: issue.id, eventType: "issue.updated", summary: `Updated ${issue.issue_key} (${fields})` });
        writeState(state);
        const result = issueView(state, issue);
        publishRealtimeEvent("issue:updated", result);
        return clone(result);
    },

    async deleteIssue(issueId) {
        const state = clone(readState());
        const issue = issueFor(state, issueId);
        if (!issue) fail("Issue not found.");
        state.issues = state.issues.filter((item) => item.id !== issue.id);
        state.comments = state.comments.filter((comment) => comment.issue_id !== issue.id);
        state.activity = state.activity.filter((event) => event.issue_id !== issue.id);
        writeState(state);
        publishRealtimeEvent("issue:deleted", { id: issue.id, issueKey: issue.issue_key });
        return null;
    },

    async sprints(projectId) {
        const state = readState();
        return clone(state.sprints.filter((sprint) => sprint.project_id === projectId).map((sprint) => sprintView(state, sprint)));
    },

    async createSprint(projectId, values) {
        const state = clone(readState());
        if (!projectFor(state, projectId)) fail("Project not found.");
        const name = String(values.name || "").trim();
        if (name.length < 2 || name.length > 80) fail("Sprint name must be 2–80 characters.");
        const sprint = {
            id: id("spr"), project_id: projectId, name,
            goal: String(values.goal || "").slice(0, 500),
            start_date: values.startDate || null, end_date: values.endDate || null,
            status: "planned", created_at: now(), updated_at: now(),
        };
        state.sprints.push(sprint);
        writeState(state);
        publishRealtimeEvent("sprint:created", sprint);
        return clone(sprint);
    },

    async updateSprint(sprintId, values) {
        const state = clone(readState());
        const sprint = state.sprints.find((item) => item.id === sprintId);
        if (!sprint) fail("Sprint not found.");
        const mapping = { startDate: "start_date", endDate: "end_date" };
        Object.entries(values).forEach(([key, value]) => { sprint[mapping[key] || key] = value; });
        sprint.updated_at = now();
        writeState(state);
        publishRealtimeEvent("sprint:updated", sprint);
        return clone(sprint);
    },

    async comments(issueId) {
        const state = readState();
        return clone(state.comments.filter((comment) => comment.issue_id === issueId).sort((a, b) => a.created_at.localeCompare(b.created_at)).map((comment) => ({ ...comment, author_name: personFor(state, comment.author_id)?.name || null })));
    },

    async issueActivity(issueId) {
        const state = readState();
        return clone(state.activity.filter((event) => event.issue_id === issueId).sort((a, b) => b.created_at.localeCompare(a.created_at)).map((event) => activityView(state, event)));
    },

    async createComment(issueId, values) {
        const state = clone(readState());
        const issue = issueFor(state, issueId);
        if (!issue) fail("Issue not found.");
        const body = String(values.body || "").trim();
        if (!body) fail("Write a comment before submitting.");
        const comment = { id: id("cmt"), issue_id: issue.id, author_id: values.authorId || "usr-ashish", body, created_at: now() };
        state.comments.push(comment);
        addActivity(state, { actorId: comment.author_id, projectId: issue.project_id, issueId: issue.id, eventType: "comment.created", summary: `Commented on ${issue.issue_key}` });
        writeState(state);
        publishRealtimeEvent("comment:created", { issueId: issue.id, comment });
        return clone({ ...comment, author_name: personFor(state, comment.author_id)?.name || null });
    },

    async activity(limit = 12) {
        const state = readState();
        return clone(state.activity.slice(0, limit).map((event) => activityView(state, event)));
    },
};
