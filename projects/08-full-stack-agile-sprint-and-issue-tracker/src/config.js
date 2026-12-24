const navigation = [
    {
        path: "/",
        label: "Overview",
        load: () => import("./pages/home"),
    },
    {
        path: "/projects",
        label: "Projects",
        load: () => import("./pages/services"),
        children: [
            {
                path: "/projects/:projectId/backlog",
                label: "Backlog",
                load: () => import("./pages/serviceDetails"),
            },
            {
                path: "/projects/:projectId/board",
                label: "Sprint board",
                load: () => import("./pages/serviceDetails"),
            },
        ],
    },
    {
        path: "/issues/:issueId",
        label: "Issues",
        load: () => import("./pages/serviceDetails"),
    },
    {
        path: "/team",
        label: "Team",
        load: () => import("./pages/contact"),
    },
    {
        path: "/settings",
        label: "Settings",
        load: () => import("./pages/about"),
    },
];

const routes = [
    {
        path: "/",
        label: "Overview",
        description: "A summary of projects, sprint progress, and assigned work.",
        load: () => import("./pages/home"),
    },
    {
        path: "/projects",
        label: "Projects",
        description: "Browse and manage agile projects.",
        load: () => import("./pages/services"),
    },
    {
        path: "/projects/:projectId/backlog",
        label: "Backlog",
        description: "Prioritize issues and prepare work for a sprint.",
        load: () => import("./pages/serviceDetails"),
    },
    {
        path: "/projects/:projectId/board",
        label: "Sprint board",
        description: "Track sprint work across workflow stages.",
        load: () => import("./pages/serviceDetails"),
    },
    {
        path: "/issues/:issueId",
        label: "Issue details",
        description: "Review an issue, its activity, and discussion.",
        load: () => import("./pages/serviceDetails"),
    },
    {
        path: "/team",
        label: "Team",
        description: "Review workspace members and assignments.",
        load: () => import("./pages/contact"),
    },
    {
        path: "/settings",
        label: "Settings",
        description: "Manage workspace preferences.",
        load: () => import("./pages/about"),
    },
];

export const config = {
    website: {
        name: "Taskflow",
        description:
            "Plan sprints, organize backlogs, and keep project work moving.",
    },

    assets: {
        favicon: `${import.meta.env.BASE_URL}favicon.ico`,
        logo: `${import.meta.env.BASE_URL}logo.png`,
        preview: `${import.meta.env.BASE_URL}preview.png`,
    },

    developer: {
        name: "Ashish Ranjan",
        username: "a2rp",
        email: "ash.ranjan09@gmail.com",

        links: {
            portfolio: "https://www.ashishranjan.net",
            github: "https://github.com/a2rp",
            repositories: "https://github.com/a2rp?tab=repositories",
            linkedin: "https://www.linkedin.com/in/aashishranjan",
            facebook: "https://www.facebook.com/theash.ashish",
            youtube: "https://www.youtube.com/@ashishranjan-ashz",
            codepen: "https://codepen.io/ash1198",
        },

        support: {
            page: "https://a2rp-donation-page.netlify.app",
            buyMeACoffee: "https://buymeacoffee.com/a2rp",
            patreon: "https://www.patreon.com/a2rp",
        },
    },

    navigation,

    routes,

    settings: {
        goTopThreshold: 300,
        headerScrollThreshold: 72,
    },
};
