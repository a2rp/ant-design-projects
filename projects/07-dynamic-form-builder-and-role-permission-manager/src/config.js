const routePlaceholder = () => import("./pages/comingSoon");

const navigation = [
    { path: "/", label: "Overview", icon: "overview" },
    { path: "/forms", label: "Forms", icon: "forms" },
    { path: "/roles", label: "Roles", icon: "roles" },
    { path: "/permissions", label: "Permissions", icon: "permissions" },
    { path: "/settings", label: "Settings", icon: "settings" },
];

const routes = [
    {
        path: "/",
        label: "Overview",
        description: "A summary of form activity, roles, and access assignments.",
        load: () => import("./pages/dashboard"),
    },
    {
        path: "/forms",
        label: "Forms",
        description: "Browse and manage reusable form templates.",
        load: () => import("./pages/forms"),
    },
    {
        path: "/forms/new",
        label: "Create form",
        description: "Create a form and build its fields.",
        load: () => import("./pages/formBuilder"),
    },
    {
        path: "/forms/:formId",
        label: "Edit form",
        description: "Edit and preview a saved form template.",
        load: () => import("./pages/formBuilder"),
    },
    {
        path: "/roles",
        label: "Roles",
        description: "Manage role names, descriptions, and members.",
        load: () => import("./pages/roles"),
    },
    {
        path: "/roles/:roleId",
        label: "Role details",
        description: "Review role details and assigned access.",
        load: () => import("./pages/roleDetails"),
    },
    {
        path: "/permissions",
        label: "Permissions",
        description: "Browse permission groups and assign access to roles.",
        load: () => import("./pages/permissions"),
    },
    {
        path: "/settings",
        label: "Settings",
        description: "Manage appearance and restore demo data.",
        load: routePlaceholder,
    },
];

export const config = {
    website: {
        name: "Form & Access Studio",
        description:
            "A practical workspace for building reusable forms and managing role permissions.",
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
    },
};
