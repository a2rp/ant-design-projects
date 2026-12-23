export const profile = {
    name: "Ashish Ranjan",
    role: "Frontend developer",
    headline: "Thoughtful interfaces, built with care.",
    introduction:
        "I build responsive web experiences with React, clear design systems, and practical attention to accessibility.",
    about: [
        "I enjoy turning a complicated idea into an interface that feels clear and easy to use. My current work is focused on React, Ant Design, reusable components, and responsive front-end development.",
        "This portfolio brings together selected projects, the tools I use, and a downloadable copy of my resume.",
    ],
    email: "ash.ranjan09@gmail.com",
    resume: "/resume.pdf",
    links: [
        { id: "website", label: "Portfolio website", url: "https://www.ashishranjan.net/", icon: "global" },
        { id: "github", label: "GitHub", url: "https://github.com/a2rp", icon: "github" },
        { id: "repositories", label: "Public repositories", url: "https://github.com/a2rp?tab=repositories", icon: "github" },
        { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/aashishranjan", icon: "linkedin" },
        { id: "codepen", label: "CodePen", url: "https://codepen.io/ash1198", icon: "codepen" },
        { id: "youtube", label: "YouTube", url: "https://www.youtube.com/@ashishranjan-ashz", icon: "youtube" },
        { id: "facebook", label: "Facebook", url: "https://www.facebook.com/theash.ashish/", icon: "facebook" },
    ],
};

export const navigation = [
    { key: "about", href: "#about", title: "About" },
    { key: "projects", href: "#projects", title: "Projects" },
    { key: "skills", href: "#skills", title: "Skills" },
    { key: "journey", href: "#journey", title: "Journey" },
    { key: "contact", href: "#contact", title: "Contact" },
];

export const projects = [
    {
        id: "learning-hub",
        title: "Ant Design Learning Hub",
        category: "Learning",
        description:
            "A guided learning workspace with 115 routed lessons, interactive examples, and practical Ant Design references.",
        image: "/projects/learning-hub.png",
        imageAlt: "Ant Design Learning Hub homepage preview",
        tags: ["React", "Ant Design", "React Router"],
        liveUrl: "https://00-ant-design-learning-hub.vercel.app",
        sourceUrl:
            "https://github.com/a2rp/ant-design-projects/tree/main/projects/00-ant-design-learning-hub",
    },
    {
        id: "component-showcase",
        title: "Ant Design Component Showcase",
        category: "Design systems",
        description:
            "A browsable reference for Ant Design foundations, themes, component categories, and responsive examples.",
        image: "/projects/component-showcase.png",
        imageAlt: "Ant Design component showcase homepage preview",
        tags: ["React", "Ant Design", "Design systems"],
        liveUrl: "https://01-ant-design-only-complete-project.vercel.app",
        sourceUrl:
            "https://github.com/a2rp/ant-design-projects/tree/main/projects/01-ant-design-only-complete-project",
    },
    {
        id: "taskflow",
        title: "Taskflow SaaS Landing Page",
        category: "Product UI",
        description:
            "A single-page SaaS marketing experience with pricing, feature storytelling, an FAQ, and a validated walkthrough form.",
        image: "/projects/taskflow.png",
        imageAlt: "Taskflow SaaS landing page preview",
        tags: ["React", "Ant Design", "Responsive UI"],
        liveUrl: "https://02-saas-product-landing-and-pricing.vercel.app",
        sourceUrl:
            "https://github.com/a2rp/ant-design-projects/tree/main/projects/02-saas-product-landing-and-pricing",
    },
];

export const projectFilters = ["All work", "Learning", "Design systems", "Product UI"];

export const skillGroups = [
    {
        title: "Frontend",
        items: ["React", "JavaScript", "HTML", "CSS", "Vite"],
    },
    {
        title: "Interface development",
        items: ["Ant Design", "Responsive layouts", "Design systems", "Accessibility", "CSS Modules"],
    },
    {
        title: "Tools and workflow",
        items: ["Git and GitHub", "ESLint", "npm", "Vercel", "Component-driven UI"],
    },
];

export const milestones = [
    {
        date: "2026",
        title: "Built an Ant Design learning hub",
        description:
            "Created a guided, multi-route reference with interactive lessons across foundations, theming, components, and utilities.",
        kind: "Learning product",
    },
    {
        date: "2026",
        title: "Developed a complete component showcase",
        description:
            "Organized Ant Design examples into a responsive interface with practical guidance and reusable patterns.",
        kind: "Design system",
    },
    {
        date: "2026",
        title: "Designed the Taskflow marketing experience",
        description:
            "Built a responsive SaaS landing page with plan comparison, FAQ interactions, and a validated walkthrough form.",
        kind: "Product interface",
    },
];

export const socialLinks = profile.links.filter(({ id }) => id !== "website");
