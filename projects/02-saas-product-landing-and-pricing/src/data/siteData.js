export const brand = {
    name: "Taskflow",
    descriptor: "Work, clearly organized",
};

export const navigationLinks = [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#workflow" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQs", href: "#faq" },
];

export const heroContent = {
    eyebrow: "A calmer workspace for growing teams",
    title: "Make room for the work that moves you forward.",
    description:
        "Bring projects, priorities, and team updates together in one clear workspace. Taskflow helps everyone know what matters and what comes next.",
    primaryAction: "Request a walkthrough",
    secondaryAction: "Explore the features",
    note: "Simple to start. Flexible as your team grows.",
};

export const featureItems = [
    {
        icon: "Compass",
        title: "Keep priorities visible",
        description:
            "Turn broad goals into clear next steps so the team can focus on the work that matters most.",
    },
    {
        icon: "Appstore",
        title: "Give every project a home",
        description:
            "Keep tasks, owners, due dates, and useful context together instead of spreading updates across tools.",
    },
    {
        icon: "LineChart",
        title: "See progress as it happens",
        description:
            "Use simple status views to spot completed work, open questions, and items that need attention.",
    },
    {
        icon: "Team",
        title: "Make teamwork easier to follow",
        description:
            "Share decisions and updates where the work lives, with a clear owner for every next step.",
    },
];

export const workflowSteps = [
    {
        number: "01",
        title: "Collect the work",
        description: "Bring requests and ideas into one shared project space.",
    },
    {
        number: "02",
        title: "Choose the next steps",
        description: "Set an owner, priority, and target date for each task.",
    },
    {
        number: "03",
        title: "Share progress clearly",
        description: "Keep updates connected to the project so everyone sees what changed.",
    },
];

export const pricingPlans = [
    {
        name: "Starter",
        description: "For a small team getting organized.",
        monthlyPrice: 0,
        annualMonthlyPrice: 0,
        priceNote: "Free to use",
        features: [
            "Up to 3 active projects",
            "Shared task boards",
            "Basic project updates",
        ],
        action: "Request Starter walkthrough",
    },
    {
        name: "Team",
        description: "For teams coordinating work every day.",
        monthlyPrice: 12,
        annualMonthlyPrice: 9,
        priceNote: "per member, per month",
        featured: true,
        features: [
            "Unlimited active projects",
            "Project timelines and priorities",
            "Shared team workspace",
            "Progress summaries",
        ],
        action: "Request Team walkthrough",
    },
    {
        name: "Business",
        description: "For growing teams that need more oversight.",
        monthlyPrice: 24,
        annualMonthlyPrice: 19,
        priceNote: "per member, per month",
        features: [
            "Everything in Team",
            "Portfolio-level project views",
            "Advanced roles and permissions",
            "Priority support",
        ],
        action: "Request Business walkthrough",
    },
];

export const faqItems = [
    {
        key: "getting-started",
        question: "Can a small team use Taskflow for free?",
        answer:
            "Yes. The sample Starter plan is free and includes a small number of active projects and shared task boards. This landing page demonstrates pricing UI only and does not create an account.",
    },
    {
        key: "switch-plans",
        question: "Can we change plans later?",
        answer:
            "The sample pricing cards show how a plan comparison can be presented. Plan changes and billing are not connected to a payment service in this project.",
    },
    {
        key: "annual-pricing",
        question: "How does annual pricing work?",
        answer:
            "Choose the annual option to see the lower monthly equivalent for a yearly commitment. The displayed prices are illustrative project content.",
    },
    {
        key: "demo-request",
        question: "Will a walkthrough request be sent to a real team?",
        answer:
            "No. The form is a front-end demonstration. It validates the fields and shows a confirmation message, but it does not send or store personal information.",
    },
];

export const footerLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Ant Design docs", href: "https://ant.design/", external: true },
];
