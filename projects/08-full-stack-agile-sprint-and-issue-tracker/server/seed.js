import { db } from "./db/index.js";

const now = new Date();
const day = (offset) => {
    const value = new Date(now);
    value.setDate(value.getDate() + offset);
    return value.toISOString().slice(0, 10);
};

export const seedDatabase = () => {
    if (db.prepare("SELECT COUNT(*) AS total FROM workspaces").get().total > 0) {
        return;
    }

    const seed = db.transaction(() => {
        db.prepare("INSERT INTO workspaces (id, slug, name) VALUES (?, ?, ?)").run(
            "ws-northstar",
            "northstar-studio",
            "Northstar Studio",
        );

        const insertUser = db.prepare(
            "INSERT INTO users (id, workspace_id, name, email, role) VALUES (?, ?, ?, ?, ?)",
        );
        [
            ["usr-ashish", "Ashish Ranjan", "ashish@example.test", "admin"],
            ["usr-maya", "Maya Patel", "maya@example.test", "manager"],
            ["usr-jordan", "Jordan Lee", "jordan@example.test", "member"],
            ["usr-priya", "Priya Shah", "priya@example.test", "member"],
            ["usr-sam", "Sam Rivera", "sam@example.test", "viewer"],
        ].forEach(([id, name, email, role]) =>
            insertUser.run(id, "ws-northstar", name, email, role),
        );

        const insertProject = db.prepare(
            "INSERT INTO projects (id, workspace_id, key, name, description, status, color, lead_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        );
        [
            ["prj-taskflow", "TASK", "Taskflow Web", "Core workspace experience and sprint management.", "active", "#2563eb", "usr-ashish"],
            ["prj-mobile", "MOB", "Mobile Companion", "A focused companion app for updates on the go.", "planned", "#7c3aed", "usr-maya"],
            ["prj-site", "SITE", "Marketing Website", "Public product pages and launch content.", "active", "#0f9f8f", "usr-jordan"],
        ].forEach(([id, key, name, description, status, color, leadId]) =>
            insertProject.run(id, "ws-northstar", key, name, description, status, color, leadId),
        );

        db.prepare(
            "INSERT INTO sprints (id, project_id, name, goal, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ).run("spr-taskflow-12", "prj-taskflow", "Sprint 12", "Ship a polished issue workflow and project overview.", day(-4), day(10), "active");
        db.prepare(
            "INSERT INTO sprints (id, project_id, name, goal, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
        ).run("spr-taskflow-13", "prj-taskflow", "Sprint 13", "Improve reporting and team collaboration.", day(11), day(25), "planned");

        const issues = [
            ["TASK-101", "Add sprint progress summary to overview", "story", "in_progress", "high", "usr-ashish", 5, "spr-taskflow-12"],
            ["TASK-102", "Create issue detail activity timeline", "task", "review", "medium", "usr-maya", 3, "spr-taskflow-12"],
            ["TASK-103", "Allow drag and drop between board columns", "story", "todo", "highest", "usr-jordan", 8, "spr-taskflow-12"],
            ["TASK-104", "Fix label contrast in dark theme", "bug", "in_progress", "high", "usr-priya", 2, "spr-taskflow-12"],
            ["TASK-105", "Add keyboard shortcut for quick search", "task", "todo", "low", "usr-maya", 2, "spr-taskflow-12"],
            ["TASK-106", "Persist project filters in the URL", "task", "done", "medium", "usr-ashish", 3, "spr-taskflow-12"],
            ["TASK-107", "Improve mobile navigation drawer", "bug", "backlog", "medium", "usr-jordan", 3, null],
            ["TASK-108", "Add CSV export for sprint issues", "story", "backlog", "low", "usr-priya", 5, null],
            ["TASK-109", "Document issue type guidelines", "task", "backlog", "lowest", "usr-sam", 1, null],
            ["TASK-110", "Add sprint completion confirmation", "task", "backlog", "medium", "usr-maya", 2, null],
            ["TASK-111", "Support inline issue assignment", "story", "backlog", "high", "usr-jordan", 5, null],
            ["TASK-112", "Review workspace accessibility labels", "spike", "backlog", "medium", "usr-priya", 3, null],
        ];
        const insertIssue = db.prepare(
            "INSERT INTO issues (id, project_id, sprint_id, issue_key, title, description, type, status, priority, assignee_id, reporter_id, story_points, position) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        );
        issues.forEach(([key, title, type, status, priority, assignee, points, sprint], index) =>
            insertIssue.run(
                `iss-${key.toLowerCase()}`,
                "prj-taskflow",
                sprint,
                key,
                title,
                `${title}. Keep the experience clear, accessible, and consistent with Taskflow's workflow.`,
                type,
                status,
                priority,
                assignee,
                "usr-ashish",
                points,
                index,
            ),
        );

        const insertLabel = db.prepare(
            "INSERT INTO labels (id, project_id, name, color) VALUES (?, ?, ?, ?)",
        );
        [
            ["lbl-ui", "UI", "#1677ff"],
            ["lbl-accessibility", "Accessibility", "#13a8a8"],
            ["lbl-improvement", "Improvement", "#722ed1"],
            ["lbl-bug", "Bug", "#d4380d"],
        ].forEach(([id, name, color]) => insertLabel.run(id, "prj-taskflow", name, color));

        const insertActivity = db.prepare(
            "INSERT INTO activity_events (id, workspace_id, actor_id, project_id, issue_id, event_type, summary) VALUES (?, ?, ?, ?, ?, ?, ?)",
        );
        [
            ["evt-1", "usr-ashish", "iss-task-101", "issue.updated", "Ashish moved TASK-101 into In progress"],
            ["evt-2", "usr-maya", "iss-task-102", "issue.created", "Maya added the issue detail activity timeline"],
            ["evt-3", "usr-jordan", "iss-task-103", "issue.updated", "Jordan added a board drag-and-drop task"],
            ["evt-4", "usr-priya", "iss-task-104", "issue.updated", "Priya reported a dark theme label contrast bug"],
        ].forEach(([id, actor, issue, type, summary]) =>
            insertActivity.run(id, "ws-northstar", actor, "prj-taskflow", issue, type, summary),
        );

        db.prepare(
            "INSERT INTO comments (id, issue_id, author_id, body) VALUES (?, ?, ?, ?)",
        ).run("cmt-1", "iss-task-101", "usr-maya", "I added the summary states to the design review. @Ashish can you confirm the totals? ");
    });

    seed();
};
