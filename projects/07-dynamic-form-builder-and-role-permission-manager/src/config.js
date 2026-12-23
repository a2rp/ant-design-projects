const navigation = [
    {
        path: "/",
        label: "Home",
        load: () => import("./pages/home"),
    },
    {
        path: "/about",
        label: "About",
        load: () => import("./pages/about"),
    },
    {
        path: "/services",
        label: "Services",
        load: () => import("./pages/services"),

        children: [
            {
                path: "/services/web-development",
                label: "Web Development",
                load: () => import("./pages/serviceDetails"),

                children: [
                    {
                        path: "/services/web-development/frontend",
                        label: "Frontend",
                        load: () => import("./pages/serviceDetails"),

                        children: [
                            {
                                path: "/services/web-development/frontend/react",
                                label: "React",
                                load: () => import("./pages/serviceDetails"),
                            },
                            {
                                path: "/services/web-development/frontend/css",
                                label: "CSS",
                                load: () => import("./pages/serviceDetails"),
                            },
                        ],
                    },
                    {
                        path: "/services/web-development/backend",
                        label: "Backend",
                        load: () => import("./pages/serviceDetails"),
                    },
                ],
            },
            {
                path: "/services/mobile-development",
                label: "Mobile Development",
                load: () => import("./pages/serviceDetails"),
            },
        ],
    },
    {
        path: "/contact",
        label: "Contact",
        load: () => import("./pages/contact"),
    },
];

const flattenRoutes = (items) =>
    items.flatMap(({ children = [], ...item }) => [
        ...(item.path && item.load ? [item] : []),
        ...flattenRoutes(children),
    ]);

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

    routes: flattenRoutes(navigation),

    settings: {
        goTopThreshold: 300,
        headerScrollThreshold: 72,
    },
};
