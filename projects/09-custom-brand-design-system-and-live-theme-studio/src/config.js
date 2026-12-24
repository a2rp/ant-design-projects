const navigation = [
    {
        path: "/",
        label: "Overview",
        load: () => import("./pages/overview"),
    },
    {
        path: "/studio",
        label: "Theme Studio",
        load: () => import("./pages/studio"),
    },
    {
        path: "/tokens",
        label: "Token Explorer",
        load: () => import("./pages/tokens"),
    },
    {
        path: "/components",
        label: "Component Gallery",
        load: () => import("./pages/components"),
    },
    {
        path: "/presets",
        label: "Theme Presets",
        load: () => import("./pages/presets"),
    },
];

export const config = {
    website: {
        name: "A&R Design System Studio",
        description:
            "Explore Ant Design tokens, theme algorithms, component previews, and reusable brand presets in a live design system studio.",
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
