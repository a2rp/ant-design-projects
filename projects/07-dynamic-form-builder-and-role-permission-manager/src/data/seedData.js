const daysAgo = (days) =>
    new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();

export const permissionGroups = [
    {
        key: "forms",
        title: "Forms",
        children: [
            { key: "forms.view", title: "View forms" },
            { key: "forms.create", title: "Create forms" },
            { key: "forms.edit", title: "Edit forms" },
            { key: "forms.publish", title: "Publish forms" },
            { key: "forms.delete", title: "Delete forms" },
        ],
    },
    {
        key: "roles",
        title: "Roles and access",
        children: [
            { key: "roles.view", title: "View roles" },
            { key: "roles.create", title: "Create roles" },
            { key: "roles.edit", title: "Edit roles" },
            { key: "roles.assign", title: "Assign permissions" },
            { key: "roles.delete", title: "Delete roles" },
        ],
    },
    {
        key: "responses",
        title: "Responses",
        children: [
            { key: "responses.view", title: "View responses" },
            { key: "responses.export", title: "Export responses" },
            { key: "responses.delete", title: "Delete responses" },
        ],
    },
    {
        key: "settings",
        title: "Settings",
        children: [
            { key: "settings.view", title: "View settings" },
            { key: "settings.update", title: "Update settings" },
        ],
    },
];

export const createSeedData = () => ({
    version: 1,
    forms: [
        {
            id: "form-team-onboarding",
            name: "Team onboarding",
            description: "Collect the details needed to welcome a new teammate.",
            category: "People",
            status: "Published",
            owner: "Ashish Ranjan",
            updatedAt: daysAgo(1),
            submissions: 38,
            fields: [
                {
                    id: "field-full-name",
                    type: "text",
                    label: "Full name",
                    required: true,
                    placeholder: "Enter your name",
                },
                {
                    id: "field-work-email",
                    type: "email",
                    label: "Work email",
                    required: true,
                    placeholder: "name@company.com",
                },
                {
                    id: "field-department",
                    type: "select",
                    label: "Department",
                    required: true,
                    options: ["Design", "Engineering", "Operations"],
                },
            ],
        },
        {
            id: "form-access-request",
            name: "Access request",
            description: "Request access to a team tool or workspace.",
            category: "Operations",
            status: "Published",
            owner: "Maya Chen",
            updatedAt: daysAgo(3),
            submissions: 64,
            fields: [
                {
                    id: "field-tool-name",
                    type: "text",
                    label: "Tool or workspace",
                    required: true,
                    placeholder: "Search or enter a tool",
                },
                {
                    id: "field-access-level",
                    type: "select",
                    label: "Access level",
                    required: true,
                    options: ["Viewer", "Editor", "Administrator"],
                },
                {
                    id: "field-business-need",
                    type: "textarea",
                    label: "Business need",
                    required: true,
                },
            ],
        },
        {
            id: "form-event-feedback",
            name: "Event feedback",
            description: "Learn how participants experienced a team event.",
            category: "Feedback",
            status: "Draft",
            owner: "Ashish Ranjan",
            updatedAt: daysAgo(6),
            submissions: 0,
            fields: [
                {
                    id: "field-event-rating",
                    type: "rating",
                    label: "How would you rate the event?",
                    required: true,
                    max: 5,
                },
                {
                    id: "field-feedback",
                    type: "textarea",
                    label: "What could we improve?",
                    required: false,
                    placeholder: "Share your thoughts",
                },
            ],
        },
    ],
    roles: [
        {
            id: "role-administrator",
            name: "Administrator",
            description: "Manage the workspace, roles, forms, and settings.",
            status: "Active",
            members: ["Ashish Ranjan", "Maya Chen"],
            permissions: permissionGroups.flatMap((group) =>
                group.children.map(({ key }) => key),
            ),
            updatedAt: daysAgo(1),
        },
        {
            id: "role-form-designer",
            name: "Form designer",
            description: "Create, edit, and publish reusable form templates.",
            status: "Active",
            members: ["Jordan Lee", "Sam Patel", "Riley Morgan"],
            permissions: [
                "forms.view",
                "forms.create",
                "forms.edit",
                "forms.publish",
                "responses.view",
                "responses.export",
            ],
            updatedAt: daysAgo(4),
        },
        {
            id: "role-reviewer",
            name: "Reviewer",
            description: "Review form submissions and provide feedback.",
            status: "Active",
            members: ["Taylor Kim", "Alex Rivera"],
            permissions: ["forms.view", "responses.view"],
            updatedAt: daysAgo(8),
        },
        {
            id: "role-observer",
            name: "Observer",
            description: "Read published forms without making changes.",
            status: "Inactive",
            members: ["Casey Brooks"],
            permissions: ["forms.view"],
            updatedAt: daysAgo(12),
        },
    ],
    permissionGroups,
    activity: [
        {
            id: "activity-form-published",
            kind: "success",
            message: "Team onboarding was published",
            createdAt: daysAgo(1),
        },
        {
            id: "activity-role-updated",
            kind: "update",
            message: "Form designer permissions were updated",
            createdAt: daysAgo(2),
        },
        {
            id: "activity-form-edited",
            kind: "update",
            message: "Access request was edited",
            createdAt: daysAgo(3),
        },
        {
            id: "activity-role-created",
            kind: "success",
            message: "Reviewer role was created",
            createdAt: daysAgo(7),
        },
    ],
});
