const navigation = [
    { path: "/", label: "Overview", load: () => import("./pages/dashboard") },
    {
        label: "Inventory",
        children: [
            { path: "/inventory/products", label: "Products", load: () => import("./pages/products") },
            { path: "/inventory/categories", label: "Categories", load: () => import("./pages/categories") },
            { path: "/inventory/warehouses", label: "Warehouses", load: () => import("./pages/warehouses") },
        ],
    },
    { path: "/orders", label: "Orders", load: () => import("./pages/orders") },
    { path: "/suppliers", label: "Suppliers", load: () => import("./pages/suppliers") },
    { path: "/reports", label: "Reports", load: () => import("./pages/reports") },
    { path: "/settings", label: "Settings", load: () => import("./pages/settings") },
];

const flattenRoutes = (items) =>
    items.flatMap(({ children = [], ...item }) => [
        ...(item.path && item.load ? [item] : []),
        ...flattenRoutes(children),
    ]);

export const config = {
    website: {
        name: "Northstar ERP",
        description: "Enterprise inventory, orders, and operations dashboard.",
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

    routes: [
        ...flattenRoutes(navigation),
        { path: "/inventory/products/:productId", label: "Product details", load: () => import("./pages/productDetails") },
        { path: "/orders/:orderId", label: "Order details", load: () => import("./pages/orderDetails") },
    ],

    settings: {
        goTopThreshold: 300,
        headerScrollThreshold: 72,
        currency: "USD",
        locale: "en-US",
    },
};
