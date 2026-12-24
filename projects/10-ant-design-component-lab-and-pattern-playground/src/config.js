const navigation = [
    { path: "/", label: "Overview", load: () => import("./pages/overview") },
    { path: "/inputs-forms", label: "Inputs & Forms", load: () => import("./pages/inputsForms") },
    { path: "/data-display", label: "Data Display", load: () => import("./pages/dataDisplay") },
    { path: "/feedback-overlays", label: "Feedback & Overlays", load: () => import("./pages/feedbackOverlays") },
    { path: "/navigation", label: "Navigation", load: () => import("./pages/navigation") },
    { path: "/utilities", label: "Utilities", load: () => import("./pages/utilities") },
    { path: "/patterns", label: "UI Patterns", load: () => import("./pages/patterns") },
];

export const config = {
    website: {
        name: "Ant Design Component Lab",
        description:
            "A practical Ant Design component reference with interactive examples, responsive patterns, and accessible frontend workflows.",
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
    routes: navigation,

    settings: {
        goTopThreshold: 300,
        headerScrollThreshold: 72,
    },
};
