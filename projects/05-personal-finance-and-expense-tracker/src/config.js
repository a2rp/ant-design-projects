import {
    AppstoreOutlined,
    BarChartOutlined,
    SwapOutlined,
    WalletOutlined,
} from "@ant-design/icons";

const navigation = [
    {
        path: "/",
        label: "Overview",
        description: "Monthly cash flow at a glance",
        icon: AppstoreOutlined,
        load: () => import("./pages/overview"),
    },
    {
        path: "/transactions",
        label: "Transactions",
        description: "Review and organize sample activity",
        icon: SwapOutlined,
        load: () => import("./pages/transactions"),
    },
    {
        path: "/budgets",
        label: "Budgets",
        description: "Set monthly category limits",
        icon: WalletOutlined,
        load: () => import("./pages/budgets"),
    },
    {
        path: "/reports",
        label: "Reports",
        description: "Explore spending trends",
        icon: BarChartOutlined,
        load: () => import("./pages/reports"),
    },
];

export const config = {
    website: {
        name: "Ledgerly",
        title: "Personal Finance and Expense Tracker",
        description:
            "A clear, local-only demo for reviewing sample income, expenses, and monthly category budgets.",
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
        currency: "USD",
        locale: "en-US",
    },
};
