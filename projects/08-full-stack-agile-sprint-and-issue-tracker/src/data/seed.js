const dateAt = (offset) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return date.toISOString().slice(0, 10);
};

const timestamp = () => new Date().toISOString().slice(0, 19).replace("T", " ");

export const createSeedData = () => {
    const createdAt = timestamp();
    const users = [
        { id: "usr-ashish", name: "Ashish Ranjan", email: "ashish@example.test", role: "admin", avatar: null },
        { id: "usr-maya", name: "Maya Patel", email: "maya@example.test", role: "manager", avatar: null },
        { id: "usr-jordan", name: "Jordan Lee", email: "jordan@example.test", role: "member", avatar: null },
        { id: "usr-priya", name: "Priya Shah", email: "priya@example.test", role: "member", avatar: null },
        { id: "usr-sam", name: "Sam Rivera", email: "sam@example.test", role: "viewer", avatar: null },
    ];
    const projects = [
        { id: "prj-taskflow", workspace_id: "ws-northstar", key: "TASK", name: "Taskflow Web", description: "Core workspace experience and sprint management.", status: "active", color: "#2563eb", lead_id: "usr-ashish", created_at: createdAt, updated_at: createdAt },
        { id: "prj-mobile", workspace_id: "ws-northstar", key: "MOB", name: "Mobile Companion", description: "A focused companion app for updates on the go.", status: "planned", color: "#7c3aed", lead_id: "usr-maya", created_at: createdAt, updated_at: createdAt },
        { id: "prj-site", workspace_id: "ws-northstar", key: "SITE", name: "Marketing Website", description: "Public product pages and launch content.", status: "active", color: "#0f9f8f", lead_id: "usr-jordan", created_at: createdAt, updated_at: createdAt },
    ];
    const sprints = [
        { id: "spr-taskflow-12", project_id: "prj-taskflow", name: "Sprint 12", goal: "Ship a polished issue workflow and project overview.", start_date: dateAt(-4), end_date: dateAt(10), status: "active", created_at: createdAt, updated_at: createdAt },
        { id: "spr-taskflow-13", project_id: "prj-taskflow", name: "Sprint 13", goal: "Improve reporting and team collaboration.", start_date: dateAt(11), end_date: dateAt(25), status: "planned", created_at: createdAt, updated_at: createdAt },
    ];
    const issueRows = [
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
    const issues = issueRows.map(([issue_key, title, type, status, priority, assignee_id, story_points, sprint_id], index) => ({
        id: `iss-${issue_key.toLowerCase()}`,
        project_id: "prj-taskflow",
        sprint_id,
        issue_key,
        title,
        description: `${title}. Keep the experience clear, accessible, and consistent with Taskflow's workflow.`,
        type,
        status,
        priority,
        assignee_id,
        reporter_id: "usr-ashish",
        story_points,
        due_date: null,
        position: index,
        created_at: createdAt,
        updated_at: createdAt,
    }));
    const activity = [
        { id: "evt-1", workspace_id: "ws-northstar", actor_id: "usr-ashish", project_id: "prj-taskflow", issue_id: "iss-task-101", event_type: "issue.updated", summary: "Ashish moved TASK-101 into In progress", created_at: createdAt },
        { id: "evt-2", workspace_id: "ws-northstar", actor_id: "usr-maya", project_id: "prj-taskflow", issue_id: "iss-task-102", event_type: "issue.created", summary: "Maya added the issue detail activity timeline", created_at: createdAt },
        { id: "evt-3", workspace_id: "ws-northstar", actor_id: "usr-jordan", project_id: "prj-taskflow", issue_id: "iss-task-103", event_type: "issue.updated", summary: "Jordan added a board drag-and-drop task", created_at: createdAt },
        { id: "evt-4", workspace_id: "ws-northstar", actor_id: "usr-priya", project_id: "prj-taskflow", issue_id: "iss-task-104", event_type: "issue.updated", summary: "Priya reported a dark theme label contrast bug", created_at: createdAt },
    ];

    return {
        workspace: { id: "ws-northstar", slug: "northstar-studio", name: "Northstar Studio", created_at: createdAt, updated_at: createdAt },
        users,
        projects,
        sprints,
        issues,
        labels: [
            { id: "lbl-ui", project_id: "prj-taskflow", name: "UI", color: "#1677ff" },
            { id: "lbl-accessibility", project_id: "prj-taskflow", name: "Accessibility", color: "#13a8a8" },
            { id: "lbl-improvement", project_id: "prj-taskflow", name: "Improvement", color: "#722ed1" },
            { id: "lbl-bug", project_id: "prj-taskflow", name: "Bug", color: "#d4380d" },
        ],
        comments: [
            { id: "cmt-1", issue_id: "iss-task-101", author_id: "usr-maya", body: "I added the summary states to the design review. @Ashish can you confirm the totals?", created_at: createdAt },
        ],
        activity,
    };
};
