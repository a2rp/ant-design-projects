import siteData from "./siteData.json";

const flattenNavigation = (items, parent = null) =>
    items.flatMap((item) => [
        { ...item, parent },
        ...flattenNavigation(item.children ?? [], item),
    ]);

const navigationItems = flattenNavigation(siteData.navigation);

const foundationNotes = {
    "design-values": {
        summary: "Ant Design's design values are practical checks for making interfaces clear, predictable, inclusive, and efficient.",
        example: "A settings page uses familiar labels, groups related controls, explains validation beside the field, and keeps destructive actions visually distinct.",
        code: `// Before adding a control, ask:\nconst designReview = {\n    clear: "Can a new user tell what this action does?",\n    consistent: "Does it behave like the same control elsewhere?",\n    inclusive: "Can keyboard and assistive-technology users use it?",\n    efficient: "Can the user finish without unnecessary steps?",\n};`,
    },
    colors: {
        summary: "Color roles communicate meaning and hierarchy. Use semantic tokens such as colorPrimary and colorError instead of scattering raw hex values across components.",
        example: "Use the primary color for the main action, success color for a completed state, and error color for a failed validation. Keep text contrast readable on every surface.",
        code: `import { ConfigProvider, Button, Alert } from "antd";\n\n<ConfigProvider theme={{\n    token: { colorPrimary: "#3157d5" },\n}}>\n    <Button type="primary">Save changes</Button>\n    <Alert type="success" message="Changes saved" />\n</ConfigProvider>`,
    },
    typography: {
        summary: "A type scale establishes hierarchy through size, weight, line height, and spacing. Use headings to describe document structure, not only to make text look large.",
        example: "A page has one clear h1, section titles as h2, and smaller subheadings as h3. Body text stays comfortable to scan and links remain identifiable.",
        code: `import { Typography } from "antd";\n\nconst { Title, Paragraph, Text } = Typography;\n\n<article>\n    <Title level={1}>Workspace settings</Title>\n    <Paragraph>Manage the people and preferences for this workspace.</Paragraph>\n    <Title level={2}>Members</Title>\n    <Text type="secondary">Changes take effect immediately.</Text>\n</article>`,
    },
    "layout-and-grid": {
        summary: "Layout rules coordinate width, alignment, and responsive behavior. Ant Design's Grid uses 24 columns so layouts can adapt at standard breakpoints.",
        example: "A dashboard can show four equal statistic cards on a wide screen, two on a tablet, and one per row on a narrow phone.",
        code: `import { Col, Row } from "antd";\n\n<Row gutter={[16, 16]}>\n    <Col xs={24} sm={12} xl={6}>Revenue</Col>\n    <Col xs={24} sm={12} xl={6}>Orders</Col>\n    <Col xs={24} sm={12} xl={6}>Customers</Col>\n    <Col xs={24} sm={12} xl={6}>Refunds</Col>\n</Row>`,
    },
    icons: {
        summary: "Icons are compact visual labels. Pair unfamiliar or ambiguous icons with text, use the official icon package, and give icon-only controls an accessible name.",
        example: "A trash icon can be used for a familiar delete action, but the button still needs aria-label=\"Delete project\" and a confirmation for destructive work.",
        code: `import { DeleteOutlined, SearchOutlined } from "@ant-design/icons";\nimport { Button, Input } from "antd";\n\n<Input prefix={<SearchOutlined aria-hidden="true" />} placeholder="Search projects" />\n<Button danger icon={<DeleteOutlined />} aria-label="Delete project" />`,
    },
    "motion-and-transitions": {
        summary: "Motion should explain a change of state, preserve spatial context, and finish quickly. It should not delay a task or be the only way to communicate status.",
        example: "When a drawer opens, a short transition connects it to its trigger. The open state is also exposed to assistive technology, and reduced-motion preferences are respected.",
        code: `import { Button, Drawer } from "antd";\nimport { useState } from "react";\n\nfunction Details() {\n    const [open, setOpen] = useState(false);\n    return (\n        <>\n            <Button onClick={() => setOpen(true)}>View details</Button>\n            <Drawer title="Project details" open={open} onClose={() => setOpen(false)} />\n        </>\n    );\n}`,
    },
    accessibility: {
        summary: "Accessible interfaces work with keyboards, screen readers, zoom, and different input methods. Semantic HTML, visible focus, labels, and clear error messages are core requirements.",
        example: "A form field has a visible label, required state, helpful instructions, and an error message connected to the field rather than communicated by color alone.",
        code: `import { Form, Input } from "antd";\n\n<Form.Item\n    label="Work email"\n    name="email"\n    rules={[{ required: true, type: "email", message: "Enter a valid work email." }]}\n>\n    <Input autoComplete="email" aria-describedby="email-help" />\n</Form.Item>\n<p id="email-help">We will use this address for account updates.</p>`,
    },
};

const topicNotes = {
    "design-tokens": ["Tokens are named decisions, such as colorPrimary or borderRadiusLG.", "A component token overrides one component without changing every other component.", "Prefer semantic names over values whose meaning is unclear."],
    "seed-map-alias-tokens": ["Seed tokens are the small set of input values used to create a theme.", "Map tokens are calculated scales such as color palettes.", "Alias tokens are semantic values consumed by components, such as colorText or colorBgContainer."],
    "seed-map-and-alias-tokens": ["Seed tokens are the small set of input values used to create a theme.", "Map tokens are calculated scales such as color palettes.", "Alias tokens are semantic values consumed by components, such as colorText or colorBgContainer."],
    "theme-algorithms": ["Algorithms transform seed tokens into a coordinated theme.", "Use defaultAlgorithm for light, darkAlgorithm for dark, and compactAlgorithm for denser controls.", "Algorithms can be combined when both dark appearance and compact density are needed."],
    "component-tokens": ["Component tokens tune a single component family.", "Keep the global design language in shared tokens and use local overrides only for intentional exceptions.", "Check hover, focus, disabled, and error states after changing a token."],
    "css-variables": ["CSS variables expose theme values to stylesheets and runtime code.", "Enable cssVar in ConfigProvider when a CSS-variable theme is useful.", "Use the generated variables instead of hard-coding a duplicate value in CSS."],
    "light-dark-and-compact": ["Appearance and density are separate decisions.", "Dark mode changes surface and text roles; compact mode reduces spacing and control size.", "Test each combination with charts, overlays, borders, and disabled controls."],
    "dynamic-theme-switcher": ["Keep the chosen theme in React state and pass the matching algorithm to ConfigProvider.", "Persist only a valid preference, and read it safely when the browser is available.", "A theme switch should not erase a form or reset unrelated page state."],
    "zero-runtime-styles": ["CSS-in-JS runtime work and prebuilt styles solve different delivery problems.", "Ant Design's current token system supports CSS variables; SSR and extraction need framework-specific setup.", "Measure the actual application before choosing an optimization, then verify hydration and style order."],
};

const topicSummaries = {
    "design-tokens": "Design tokens are named visual decisions shared by components, such as colorPrimary, fontSize, or borderRadius. They let a product change its design consistently without editing dozens of unrelated styles.",
    "seed-map-alias-tokens": "Ant Design organizes theme values as seed, map, and alias tokens. A few seed choices create coordinated scales, and alias tokens give those values meaningful jobs in components.",
    "seed-map-and-alias-tokens": "Ant Design organizes theme values as seed, map, and alias tokens. A few seed choices create coordinated scales, and alias tokens give those values meaningful jobs in components.",
    "theme-algorithms": "Theme algorithms turn a seed palette into a usable light, dark, or compact theme. ConfigProvider applies the result to Ant Design components in its subtree.",
    "component-tokens": "Component tokens adjust one family of controls, such as Button, without unexpectedly changing every component that uses the same global token.",
    "css-variables": "CSS variables make the current theme values available to ordinary stylesheets. They are useful when custom components need to match the active Ant Design theme.",
    "light-dark-compact": "Light and dark describe appearance, while compact describes density. They can be combined so a dense interface remains readable in either color scheme.",
    "light-dark-and-compact": "Light and dark describe appearance, while compact describes density. They can be combined so a dense interface remains readable in either color scheme.",
    "dynamic-theme-switcher": "A theme switcher stores a small preference and passes the matching algorithm to ConfigProvider. A good switcher updates immediately and keeps the choice after refresh.",
    "zero-runtime-styles": "Zero-runtime styling aims to avoid generating component styles during each browser render. Choose an approach that matches your Ant Design version and rendering framework, and verify server/client styles remain consistent.",
};

const topicExamples = {
    "design-tokens": `import { ConfigProvider, Button } from "antd";\n\n<ConfigProvider theme={{ token: { colorPrimary: "#3157d5", borderRadius: 10 } }}>\n    <Button type="primary">Save</Button>\n</ConfigProvider>`,
    "seed-map-alias-tokens": `import { ConfigProvider, theme } from "antd";\n\n<ConfigProvider\n    theme={{\n        algorithm: theme.defaultAlgorithm,\n        token: { colorPrimary: "#3157d5", borderRadius: 10 },\n    }}\n>\n    <Application />\n</ConfigProvider>`,
    "seed-map-and-alias-tokens": `import { ConfigProvider, theme } from "antd";\n\n<ConfigProvider\n    theme={{\n        algorithm: theme.defaultAlgorithm,\n        token: { colorPrimary: "#3157d5", borderRadius: 10 },\n    }}\n>\n    <Application />\n</ConfigProvider>`,
    "theme-algorithms": `import { ConfigProvider, theme } from "antd";\n\n<ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}>\n    <DarkModeSettings />\n</ConfigProvider>`,
    "component-tokens": `import { ConfigProvider, Button } from "antd";\n\n<ConfigProvider\n    theme={{\n        components: {\n            Button: { controlHeight: 44, borderRadius: 12 },\n        },\n    }}\n>\n    <Button type="primary">Continue</Button>\n</ConfigProvider>`,
    "css-variables": `import { ConfigProvider, Button } from "antd";\n\n<ConfigProvider theme={{ cssVar: true }}>\n    <Button type="primary">Themed action</Button>\n</ConfigProvider>\n\n/* A custom stylesheet can then reference an Ant Design variable. */\n.customPanel {\n    color: var(--ant-color-text);\n    background: var(--ant-color-bg-container);\n}`, 
    "light-dark-compact": `import { ConfigProvider, theme } from "antd";\n\nconst algorithm = theme.darkAlgorithm;\nconst compactAlgorithm = theme.compactAlgorithm;\n\n<ConfigProvider theme={{ algorithm: [algorithm, compactAlgorithm] }}>\n    <DenseDarkTable />\n</ConfigProvider>`,
    "light-dark-and-compact": `import { ConfigProvider, theme } from "antd";\n\nconst algorithm = theme.darkAlgorithm;\nconst compactAlgorithm = theme.compactAlgorithm;\n\n<ConfigProvider theme={{ algorithm: [algorithm, compactAlgorithm] }}>\n    <DenseDarkTable />\n</ConfigProvider>`,
    "dynamic-theme-switcher": `import { ConfigProvider, Select, theme } from "antd";\n\nconst algorithms = { light: theme.defaultAlgorithm, dark: theme.darkAlgorithm };\n\nfunction ThemeArea({ mode }) {\n    return (\n        <ConfigProvider theme={{ algorithm: algorithms[mode] }}>\n            <Select aria-label="Theme" value={mode} options={[{ value: "light" }, { value: "dark" }]} />\n        </ConfigProvider>\n    );\n}`,
    "zero-runtime-styles": `// Keep custom application styles predictable and version-aware.\nimport "antd/dist/reset.css";\nimport "./theme.css";\n\n// For server-rendered apps, follow the style extraction guide\n// for the exact Ant Design version and framework in use.`,
};

const utilityNotes = {
    "installation-and-setup": "Install antd and @ant-design/icons, then import the documented reset stylesheet once in the app entry point. Build components with named imports and keep package and lockfile changes together.",
    "style-reset": "Import antd/dist/reset.css once before application-specific global styles. The reset establishes predictable browser defaults; your own design tokens and component styles should follow it.",
    icons: "Install @ant-design/icons separately, import only the icons you use, and provide accessible labels for icon-only actions. Decorative icons can be hidden from assistive technology.",
    localization: "Wrap the relevant application area in ConfigProvider and pass the locale object for built-in strings. Also localize your own dates, numbers, validation copy, and content.",
    "right-to-left": "Set direction to rtl on ConfigProvider for Ant Design's RTL behavior. Verify custom CSS, charts, directional icons, keyboard order, and mixed-direction text too.",
    "typescript-and-utility-types": "Use component prop types for wrappers and keep domain models separate from presentation props. Prefer narrow, explicit types over broad any values.",
    "server-side-rendering": "For SSR, use the framework integration and style extraction supported by the Ant Design version in use. Verify server and client render the same locale, theme, and markup.",
    migration: "Read the migration notes for each major version, update dependencies in a branch, resolve removed APIs, then run type checks, tests, and visual checks before release.",
};

const utilityExamples = {
    "installation-and-setup": `npm install antd @ant-design/icons\n\n// src/main.jsx\nimport "antd/dist/reset.css";\nimport App from "./App.jsx";`,
    "style-reset": `// Import once in the application entry file.\nimport "antd/dist/reset.css";\nimport "./index.css";`,
    icons: `import { SearchOutlined } from "@ant-design/icons";\nimport { Button } from "antd";\n\n<Button icon={<SearchOutlined aria-hidden="true" />}>Search</Button>`,
    localization: `import { ConfigProvider, DatePicker } from "antd";\nimport enUS from "antd/locale/en_US";\n\n<ConfigProvider locale={enUS}>\n    <DatePicker aria-label="Choose a date" />\n</ConfigProvider>`,
    "right-to-left": `import { ConfigProvider, Input } from "antd";\n\n<ConfigProvider direction="rtl">\n    <Input aria-label="ابحث" placeholder="ابحث" />\n</ConfigProvider>`,
    "typescript-and-utility-types": `import type { ComponentProps } from "react";\nimport { Button } from "antd";\n\ntype SaveButtonProps = Pick<ComponentProps<typeof Button>, "loading" | "disabled">;\n\nfunction SaveButton(props: SaveButtonProps) {\n    return <Button type="primary" {...props}>Save</Button>;\n}`,
    "server-side-rendering": `// Use the style registry or extraction integration documented\n// for your framework and installed Ant Design version.\n// Keep locale, theme, and initial data the same on server and client.`,
    migration: `// 1. Read the migration notes for the target major version.\n// 2. Update package.json and package-lock.json together.\n// 3. Fix removed APIs and review changed defaults.\n// 4. Run lint, build, interaction, and visual checks.`,
};

const overviewSummaries = {
    "/foundations": "Foundations explain the decisions behind an interface: how people should understand it, how color and type communicate hierarchy, and how layout, motion, and accessibility support real tasks.",
    "/theming": "Theming connects named design tokens and algorithms to the colors, sizes, and component states people see. Follow these lessons to build a reusable theme and switch it safely.",
    "/components": "Browse Ant Design's component catalog by the task each category supports. Every component detail page includes an explanation, example code, an interactive preview, and an official reference.",
    "/components/general": "General components create common actions and readable content, from buttons and floating actions to icons and typography.",
    "/components/layout": "Layout components arrange content into clear regions, responsive columns, and adjustable panels.",
    "/components/navigation": "Navigation components help people understand where they are, move between sections, and follow multi-step tasks.",
    "/components/data-entry": "Data-entry components collect values. Choose a control based on the kind of answer, the number of options, and the amount of help the person needs.",
    "/components/data-display": "Data-display components organize records, dates, status, and media so people can scan information and find details.",
    "/components/feedback": "Feedback components explain what happened, what is still loading, and what a person can do next.",
    "/components/other": "Other components provide application context, sticky behavior, decorative patterns, and shared configuration.",
    "/utilities": "Utilities and guides cover setup and integration work around Ant Design, including styles, icons, language, right-to-left layouts, TypeScript, server rendering, and upgrades.",
};

const customSummaries = {
    "pro-components": "Ant Design Pro Components are separate packages built for data-heavy business applications. They add higher-level workflows such as schema-driven forms and queryable tables.",
    "pro-layout": "ProLayout provides an application shell with menus, page headers, and common admin navigation patterns.",
    "pro-form": "ProForm builds forms from higher-level field components and supports common submit and layout workflows.",
    "pro-table": "ProTable combines a table with search forms, request handling, pagination, and common data-management actions.",
    "pro-descriptions": "ProDescriptions displays record details in a structured description layout and can integrate with ProTable patterns.",
    "pro-list": "ProList presents searchable or paginated records as responsive list items for workflows that are not best represented by a dense table.",
    "editable-pro-table": "EditableProTable combines row editing with tabular data and is useful for controlled inline updates.",
};

const componentDescriptions = {
    button: "Button triggers an action or navigation. Choose a visual type based on importance and use loading, disabled, and danger states deliberately.",
    "float-button": "FloatButton provides a prominent action that stays available while content scrolls. Keep it away from important content and name it for assistive technology.",
    icon: "Ant Design icons are React components. Use them to reinforce meaning, not as the only label for an unfamiliar action.",
    typography: "Typography provides semantic text components and standard hierarchy. Match the visual level to the document outline.",
    divider: "Divider separates related content and can include a label when the relationship needs explanation.",
    flex: "Flex arranges children along a row or column with alignment, wrapping, and gap controls.",
    grid: "Grid arranges responsive columns using Row and Col. Breakpoint props let columns resize or stack.",
    layout: "Layout provides structural regions such as header, sider, content, and footer for an application shell.",
    masonry: "Masonry arranges items in a staggered grid when cards have different heights. Use it only when the reading order remains understandable.",
    space: "Space adds consistent gaps between related controls or content without custom margin rules on every child.",
    splitter: "Splitter lets users resize adjacent panels. Preserve usable minimum widths and keyboard operation.",
    anchor: "Anchor links to sections within a long page and can indicate which section is currently in view.",
    breadcrumb: "Breadcrumb shows the current location in a hierarchy and provides links to ancestor pages.",
    dropdown: "Dropdown reveals a list of actions or choices. Use menu items for actions and a Select when the user is choosing a persistent value.",
    menu: "Menu presents related navigation or commands. Keep hierarchy shallow and labels concise.",
    pagination: "Pagination divides a large collection into pages and makes the current page and total clear.",
    steps: "Steps show progress through a sequence. Make the current step obvious and explain whether earlier steps can be revisited.",
    tabs: "Tabs switch among peer sections of content. Use them when sections are closely related and the user needs quick switching.",
    form: "Form coordinates fields, validation, submission, and reset. Define names and rules so values are predictable.",
    input: "Input collects short text. Give it a visible label, useful placeholder only as an example, and appropriate autocomplete behavior.",
    select: "Select lets a user choose from a known set of options. Use clear labels and avoid hiding important context in placeholders.",
    switch: "Switch immediately turns a setting on or off. Use it for a binary setting that takes effect immediately, not for an unsubmitted form choice.",
    table: "Table presents structured records in rows and columns. Define stable row keys, useful empty states, and responsive behavior.",
    modal: "Modal interrupts the current view for a focused task. Provide a clear title, close path, and safe focus behavior.",
    alert: "Alert communicates a persistent message or state. Include text that explains the status instead of relying on color alone.",
    list: "List renders repeated records with optional metadata and actions. The newer Listy component is the recommended direction for current Ant Design releases.",
    listy: "Listy is the newer list pattern for rendering repeated records with flexible content and actions. Confirm availability against the installed Ant Design version.",
    "border-beam": "BorderBeam is a decorative showcase pattern rather than a standard Ant Design component. Keep the effect subtle and provide a reduced-motion fallback.",
    cascader: "Cascader lets a person choose a value through several dependent levels, such as country, region, and city. Use it when each choice determines the next set of options.",
    mentions: "Mentions supports short text that includes references such as people or teams. Provide clear suggestions and preserve the full text value in form state.",
    transfer: "Transfer moves items between two collections. Add search or grouping when the list is large, and make the selected and available sides clear.",
    upload: "Upload selects and sends files. Explain accepted types and size limits before selection, then show progress, success, and failure states.",
    avatar: "Avatar represents a person or entity with an image, initials, or a fallback. Give meaningful images alternative text and treat decorative avatars accordingly.",
    badge: "Badge adds a small count or status marker to another item. Keep counts short and provide an accessible label for icon-only status indicators.",
    calendar: "Calendar presents dates in a month or year view. Choose it for browsing date-based content; use DatePicker for entering one date in a form.",
    carousel: "Carousel shows a sequence of slides when only a few items need the available space. Provide controls, keyboard support, and avoid automatic movement that users cannot pause.",
    collapse: "Collapse hides and reveals sections while keeping the page focused. Use clear panel headings and indicate each panel's expanded state.",
    descriptions: "Descriptions displays labeled details in a compact, aligned layout. Use it for read-only record information rather than editable form fields.",
    empty: "Empty explains why a collection has no content and can offer a useful next action. Distinguish a genuinely empty state from a filter with no matches.",
    image: "Image adds preview, placeholder, and fallback behavior around images. Supply useful alt text and keep the surrounding layout stable while loading.",
    popover: "Popover displays contextual content after a user action. Keep it short, dismissible, and positioned so it does not hide the action the person needs next.",
    "qr-code": "QRCode renders a scannable value. Make the underlying URL or code available as text so the content can still be used without a camera.",
    segmented: "Segmented switches between a small set of peer views or options. Use short labels and do not use it for long or hierarchical option lists.",
    statistic: "Statistic highlights a number and its unit or context. State what is being measured and whether the value is current or compared with another period.",
    timeline: "Timeline orders events along a sequence. Include dates or relative times and do not make color the only signal for event type.",
    tooltip: "Tooltip explains a control on hover or focus. Keep the text brief and ensure the control remains understandable without the tooltip.",
    tour: "Tour guides people through named interface steps. Let them skip or exit, and keep the instructions available when the tour ends.",
    tree: "Tree displays hierarchical items that can expand, collapse, or be selected. Provide an understandable label and keyboard navigation for each node.",
    drawer: "Drawer presents a focused task or details beside the current page. Keep its title and close action clear, and restore focus to its trigger when dismissed.",
    message: "Message gives brief feedback after an action. Use persistent inline content for instructions or errors that users may need to revisit.",
    notification: "Notification reports a background event in a separate area of the screen. Keep important information in the page too when users must act on it.",
    affix: "Affix keeps a small useful control visible while scrolling. Avoid covering content and consider sticky headers and small viewports.",
    app: "App provides a context for Ant Design feedback APIs such as message and notification. Place it near the application root and use its hooks within the context.",
    "config-provider": "ConfigProvider shares theme, locale, direction, and other configuration with its descendants. Put it high enough in the tree to cover the interface that needs those settings.",
    "auto-complete": "AutoComplete suggests matching values while a person types. Use it when suggestions help with free-form input, and keep keyboard selection and a useful no-results state available.",
    checkbox: "Checkbox represents an independent choice or a group of choices. Use a radio group when the person must select exactly one option from a small set.",
    "color-picker": "ColorPicker lets a person choose a color and inspect its value. Show the chosen value in text when the exact color matters, and validate it before saving design tokens.",
    "date-picker": "DatePicker collects a date or date range. Explain the expected date format, disable impossible dates, and store the value in the format your application needs.",
    "input-number": "InputNumber collects a numeric value with optional limits and step controls. Set meaningful min, max, and precision values, then validate the value before using it.",
    radio: "Radio presents a short list where one option must be selected. Use a Select for long lists and Checkbox when multiple choices are allowed.",
    rate: "Rate collects a small ordinal score, often with stars. Add an accessible label and explain the scale, such as 1 to 5, so the value is clear.",
    slider: "Slider selects a value or range along a continuous scale. Show the current value and provide an input alternative when exact keyboard entry matters.",
    "time-picker": "TimePicker collects a time of day. State the time zone and 12-hour or 24-hour convention when they affect the task.",
    "tree-select": "TreeSelect combines a hierarchical option tree with a compact selector. Use it when the user needs to choose a node from a deep hierarchy without seeing the whole tree all the time.",
    card: "Card groups related content and actions in a clear surface. Use a heading and concise details, and avoid nesting many cards because that weakens the page hierarchy.",
    tag: "Tag labels, categorizes, or shows a compact state. Use short text and pair color with a word so the meaning remains clear without color vision.",
    popconfirm: "Popconfirm asks for a quick confirmation beside the action that triggered it. Use Modal for a complex decision that needs more context or several fields.",
    progress: "Progress shows how much of a task is complete. Include a label or value and distinguish a known failure from work that is still running.",
    result: "Result summarizes the outcome of a page-level operation, such as success, failure, or no permission. Give the next useful action when the person can recover.",
    skeleton: "Skeleton previews the shape of content while it loads. Use it only when the layout is known, and replace it promptly with content or an error state.",
    spin: "Spin indicates that an area is waiting for work to finish. Keep the wait bounded when possible and add a helpful label for assistive technology.",
    watermark: "Watermark overlays ownership or confidentiality text on content. Keep it readable without blocking interaction, and do not treat a watermark as access control.",
    util: "Util is Ant Design's miscellaneous helper area rather than a single rendered control. Prefer documented public components and utilities, and avoid importing internal package paths that can change between releases.",
};

const exampleOverrides = {
    typography: `import { Typography } from "antd";\n\nconst { Title, Paragraph, Text } = Typography;\n\n<article>\n    <Title level={2}>Project overview</Title>\n    <Paragraph>Review the goal, owner, and current progress before the next team check-in.</Paragraph>\n    <Text type="secondary">Updated today</Text>\n</article>`,
    layout: `import { Layout, Menu } from "antd";\n\nconst { Content, Footer, Header, Sider } = Layout;\n\n<Layout style={{ minHeight: 320 }}>\n    <Sider theme="light"><Menu items={[{ key: "projects", label: "Projects" }]} /></Sider>\n    <Layout>\n        <Header>Workspace</Header>\n        <Content style={{ padding: 24 }}>Project content goes here.</Content>\n        <Footer>Workspace help and legal links</Footer>\n    </Layout>\n</Layout>`,
    masonry: `import { Card, Masonry } from "antd";\n\nconst cards = [\n    { key: "brief", title: "Project brief", height: 150 },\n    { key: "research", title: "Research notes", height: 210 },\n    { key: "review", title: "Review tasks", height: 175 },\n];\n\n<Masonry\n    columns={{ xs: 1, sm: 2, lg: 3 }}\n    gutter={16}\n    items={cards.map((card) => ({ ...card, data: card }))}\n    itemRender={({ data }) => <Card title={data.title}>Open this project item.</Card>}\n/>`,
    empty: `import { Button, Empty } from "antd";\n\n<Empty\n    description="No projects match these filters"\n>\n    <Button type="primary">Clear filters</Button>\n</Empty>`,
    list: `import { List } from "antd";\n\nconst projects = [\n    { id: "p1", name: "Website refresh", owner: "Ari" },\n    { id: "p2", name: "Help center", owner: "Dev" },\n];\n\n<List\n    header="Projects (legacy List example)"\n    dataSource={projects}\n    rowKey="id"\n    renderItem={(project) => (\n        <List.Item extra={project.owner}>\n            <List.Item.Meta title={project.name} description={project.owner} />\n        </List.Item>\n    )}\n/>`,
    listy: `import { Listy } from "antd";\n\nconst projects = [\n    { id: "p1", name: "Website refresh", owner: "Ari" },\n    { id: "p2", name: "Help center", owner: "Dev" },\n];\n\n<Listy\n    rowKey="id"\n    items={projects}\n    itemRender={(project) => (\n        <article>\n            <strong>{project.name}</strong>\n            <span>Owner: {project.owner}</span>\n        </article>\n    )}\n/>`,
    tour: `import { Button, Tour } from "antd";\nimport { useRef, useState } from "react";\n\nfunction ProjectTour() {\n    const createButton = useRef(null);\n    const [open, setOpen] = useState(false);\n\n    return (\n        <>\n            <Button ref={createButton} onClick={() => setOpen(true)}>Create a project</Button>\n            <Tour\n                open={open}\n                onClose={() => setOpen(false)}\n                steps={[{ title: "Start here", description: "Create the first project for your workspace.", target: () => createButton.current }]}\n            />\n        </>\n    );\n}`,
    message: `import { App, Button } from "antd";\n\nfunction SaveProjectButton() {\n    const { message } = App.useApp();\n\n    return (\n        <Button onClick={() => message.success("Project saved")}>\n            Save project\n        </Button>\n    );\n}\n\n// Render SaveProjectButton somewhere inside Ant Design's <App> provider.`,
    notification: `import { App, Button } from "antd";\n\nfunction InviteButton() {\n    const { notification } = App.useApp();\n\n    return (\n        <Button\n            onClick={() => notification.success({\n                title: "Invitation sent",\n                description: "Ari can now open the project workspace.",\n            })}\n        >\n            Invite teammate\n        </Button>\n    );\n}\n\n// Render InviteButton somewhere inside Ant Design's <App> provider.`,
    button: `import { Button, Space } from "antd";\n\n<Space wrap>\n    <Button type="primary">Save changes</Button>\n    <Button>Preview</Button>\n    <Button danger>Delete draft</Button>\n</Space>`,
    input: `import { Input } from "antd";\n\n<Input.Search\n    aria-label="Search projects"\n    placeholder="Try: mobile app"\n    allowClear\n    onSearch={(value) => console.log("Search:", value)}\n/>`,
    select: `import { Select } from "antd";\n\n<Select\n    aria-label="Choose a project status"\n    defaultValue="planning"\n    options={[\n        { value: "planning", label: "Planning" },\n        { value: "active", label: "Active" },\n        { value: "complete", label: "Complete" },\n    ]}\n/>`,
    switch: `import { Switch } from "antd";\n\n<Switch\n    defaultChecked\n    checkedChildren="On"\n    unCheckedChildren="Off"\n    aria-label="Enable email updates"\n/>`,
    alert: `import { Alert, Space } from "antd";\n\n<Space direction="vertical" style={{ width: "100%" }}>\n    <Alert type="success" showIcon message="Profile saved" />\n    <Alert type="warning" showIcon message="Two fields need review" />\n</Space>`,
    card: `import { Card } from "antd";\n\n<Card title="Launch checklist" extra={<a href="/tasks">View tasks</a>}>\n    <p>Review the release notes and confirm the support handoff.</p>\n</Card>`,
    tag: `import { Space, Tag } from "antd";\n\n<Space wrap>\n    <Tag color="blue">In progress</Tag>\n    <Tag color="green">Approved</Tag>\n    <Tag>Draft</Tag>\n</Space>`,
    table: `import { Table, Tag } from "antd";\n\nconst columns = [\n    { title: "Project", dataIndex: "name", key: "name" },\n    { title: "Owner", dataIndex: "owner", key: "owner" },\n    { title: "Status", dataIndex: "status", key: "status", render: (status) => <Tag>{status}</Tag> },\n];\nconst data = [{ key: "p1", name: "Website refresh", owner: "Ari", status: "Active" }];\n\n<Table columns={columns} dataSource={data} pagination={false} />`,
    form: `import { Button, Form, Input } from "antd";\n\n<Form layout="vertical" onFinish={(values) => console.log(values)}>\n    <Form.Item name="project" label="Project name" rules={[{ required: true, message: "Enter a project name." }]}>\n        <Input placeholder="Example: Customer portal" />\n    </Form.Item>\n    <Button type="primary" htmlType="submit">Create project</Button>\n</Form>`,
    modal: `import { Button, Modal } from "antd";\nimport { useState } from "react";\n\nfunction PreviewAction() {\n    const [open, setOpen] = useState(false);\n    return (\n        <>\n            <Button onClick={() => setOpen(true)}>Preview details</Button>\n            <Modal title="Project preview" open={open} onCancel={() => setOpen(false)} footer={null}>\n                <p>Check the project summary before sharing it with your team.</p>\n            </Modal>\n        </>\n    );\n}`, 
    tabs: `import { Tabs } from "antd";\n\n<Tabs\n    items={[\n        { key: "overview", label: "Overview", children: <p>Project goals and current status.</p> },\n        { key: "activity", label: "Activity", children: <p>Recent changes and updates.</p> },\n    ]}\n/>`,
    pagination: `import { Pagination } from "antd";\n\n<Pagination\n    defaultCurrent={1}\n    total={84}\n    pageSize={10}\n    showSizeChanger\n    aria-label="Project result pages"\n/>`,
    icon: `import { SearchOutlined } from "@ant-design/icons";\nimport { Button } from "antd";\n\n<Button icon={<SearchOutlined aria-hidden="true" />} aria-label="Search projects" />`,
    "float-button": `import { FloatButton } from "antd";\n\n<FloatButton.BackTop visibilityHeight={320} aria-label="Back to top" />`,
    "input-number": `import { InputNumber } from "antd";\n\n<InputNumber min={1} max={20} defaultValue={3} aria-label="Team size" />`,
    "color-picker": `import { ColorPicker } from "antd";\n\n<ColorPicker defaultValue="#3157d5" showText aria-label="Choose brand color" />`,
    "date-picker": `import { DatePicker } from "antd";\n\n<DatePicker aria-label="Choose a due date" />`,
    "time-picker": `import { TimePicker } from "antd";\n\n<TimePicker aria-label="Choose a meeting time" format="h:mm a" />`,
    slider: `import { Slider } from "antd";\n\n<Slider defaultValue={35} min={0} max={100} aria-label="Completion percentage" />`,
    rate: `import { Rate } from "antd";\n\n<Rate defaultValue={4} aria-label="Rate your experience" />`,
    checkbox: `import { Checkbox } from "antd";\n\n<Checkbox>Include archived projects</Checkbox>`,
    radio: `import { Radio } from "antd";\n\n<Radio.Group defaultValue="monthly" aria-label="Billing interval">\n    <Radio value="monthly">Monthly</Radio>\n    <Radio value="yearly">Yearly</Radio>\n</Radio.Group>`,
    "auto-complete": `import { AutoComplete } from "antd";\n\n<AutoComplete\n    aria-label="Choose an assignee"\n    options={[{ value: "Ari" }, { value: "Dev" }]}\n    placeholder="Search people"\n/>`,
    "qr-code": `import { QRCode } from "antd";\n\n<QRCode value="https://example.com/shared-project" status="active" />`,
    "tree-select": `import { TreeSelect } from "antd";\n\n<TreeSelect\n    aria-label="Choose a team"\n    treeData={[{ title: "Design", value: "design", children: [{ title: "Product", value: "product" }] }]}\n    placeholder="Select a team"\n/>`,
    "popconfirm": `import { Popconfirm, Button } from "antd";\n\n<Popconfirm title="Archive this project?" onConfirm={() => console.log("Archived")}>\n    <Button>Archive</Button>\n</Popconfirm>`,
    progress: `import { Progress } from "antd";\n\n<Progress percent={68} status="active" />`,
    result: `import { Result } from "antd";\n\n<Result status="success" title="Project created" subTitle="Your team can start adding tasks." />`,
    skeleton: `import { Skeleton } from "antd";\n\n<Skeleton active paragraph={{ rows: 3 }} />`,
    spin: `import { Spin } from "antd";\n\n<Spin tip="Loading project details..." />`,
    watermark: `import { Watermark } from "antd";\n\n<Watermark content="Internal preview">\n    <div style={{ minHeight: 160, padding: 24 }}>Draft workspace content</div>\n</Watermark>`,
    "config-provider": `import { ConfigProvider, Button } from "antd";\n\n<ConfigProvider theme={{ token: { colorPrimary: "#3157d5" } }}>\n    <Button type="primary">Apply shared theme</Button>\n</ConfigProvider>`,
    "border-beam": `// BorderBeam is a decorative custom pattern, not an Ant Design export.\n<div className="beamCard">\n    <span className="beamCard__content">New activity</span>\n</div>\n\n/* Respect prefers-reduced-motion for animated borders. */`,
    util: `// Prefer documented public APIs over internal helpers.\nimport { Form } from "antd";\n\nconst [form] = Form.useForm();\nform.setFieldValue("projectName", "Website refresh");`,
    divider: `import { Divider } from "antd";\n\n<p>Workspace settings</p>\n<Divider orientation="left">Member permissions</Divider>\n<p>Choose who can invite other people.</p>`,
    flex: `import { Button, Flex } from "antd";\n\n<Flex justify="space-between" align="center" gap="middle" wrap>\n    <span>Project settings</span>\n    <Button type="primary">Save</Button>\n</Flex>`,
    grid: `import { Col, Row } from "antd";\n\n<Row gutter={[16, 16]}>\n    <Col xs={24} md={12} xl={8}>Overview card</Col>\n    <Col xs={24} md={12} xl={8}>Activity card</Col>\n    <Col xs={24} md={12} xl={8}>Team card</Col>\n</Row>`,
    "layout-component": `import { Layout } from "antd";\n\nconst { Header, Content, Footer } = Layout;\n\n<Layout>\n    <Header>Workspace navigation</Header>\n    <Content>Page content</Content>\n    <Footer>Help and legal links</Footer>\n</Layout>`,
    space: `import { Button, Space } from "antd";\n\n<Space wrap size="middle">\n    <Button type="primary">Save</Button>\n    <Button>Cancel</Button>\n</Space>`,
    splitter: `import { Splitter, Typography } from "antd";\n\n<Splitter style={{ height: 220 }}>\n    <Splitter.Panel min="30%"><Typography.Text>Project list</Typography.Text></Splitter.Panel>\n    <Splitter.Panel min="35%"><Typography.Text>Selected project details</Typography.Text></Splitter.Panel>\n</Splitter>`,
    anchor: `import { Anchor } from "antd";\n\n<Anchor\n    items={[\n        { key: "overview", href: "#overview", title: "Overview" },\n        { key: "members", href: "#members", title: "Members" },\n    ]}\n/>`,
    breadcrumb: `import { Breadcrumb } from "antd";\n\n<Breadcrumb\n    items={[{ title: "Workspace" }, { title: "Projects" }, { title: "Website refresh" }]}\n/>`,
    dropdown: `import { Button, Dropdown } from "antd";\n\n<Dropdown menu={{ items: [{ key: "rename", label: "Rename project" }, { key: "archive", label: "Archive project" }] }}>\n    <Button>Project actions</Button>\n</Dropdown>`,
    menu: `import { Menu } from "antd";\n\n<Menu\n    mode="inline"\n    selectedKeys={["projects"]}\n    items={[{ key: "projects", label: "Projects" }, { key: "team", label: "Team" }]}\n/>`,
    steps: `import { Steps } from "antd";\n\n<Steps\n    current={1}\n    items={[{ title: "Account" }, { title: "Workspace" }, { title: "Review" }]}\n/>`,
    cascader: `import { Cascader } from "antd";\n\n<Cascader\n    aria-label="Choose an organization"\n    options={[{ value: "design", label: "Design", children: [{ value: "product", label: "Product" }] }]}\n    placeholder="Choose a team"\n/>`,
    mentions: `import { Mentions } from "antd";\n\n<Mentions\n    aria-label="Write a project update"\n    options={[{ value: "Ari", label: "Ari" }, { value: "Dev", label: "Dev" }]}\n    placeholder="Write an update and mention a teammate"\n/>`,
    transfer: `import { Transfer } from "antd";\n\n<Transfer\n    dataSource={[{ key: "ari", title: "Ari" }, { key: "dev", title: "Dev" }]}\n    targetKeys={["ari"]}\n    render={(item) => item.title}\n/>`,
    upload: `import { Upload, Button } from "antd";\n\n<Upload accept=".pdf,.png" maxCount={1} beforeUpload={() => false}>\n    <Button>Select one project brief</Button>\n</Upload>`,
    avatar: `import { Avatar, Space } from "antd";\n\n<Space>\n    <Avatar aria-label="Ari Patel">AP</Avatar>\n    <Avatar aria-label="Dev Malik">DM</Avatar>\n</Space>`,
    badge: `import { Badge, Button } from "antd";\n\n<Badge count={3} overflowCount={9}>\n    <Button aria-label="Notifications, 3 unread">Updates</Button>\n</Badge>`,
    calendar: `import { Calendar } from "antd";\n\n<Calendar fullscreen={false} aria-label="Project schedule" />`,
    carousel: `import { Carousel } from "antd";\n\n<Carousel arrows accessibility={{}} autoplay={false}>\n    <div><h3>Plan the work</h3></div>\n    <div><h3>Review progress</h3></div>\n</Carousel>`,
    collapse: `import { Collapse } from "antd";\n\n<Collapse\n    items={[\n        { key: "1", label: "Workspace details", children: <p>Name, URL, and description.</p> },\n        { key: "2", label: "Member permissions", children: <p>Roles and access rules.</p> },\n    ]}\n/>`,
    descriptions: `import { Descriptions } from "antd";\n\n<Descriptions title="Project details" bordered column={2}>\n    <Descriptions.Item label="Owner">Ari</Descriptions.Item>\n    <Descriptions.Item label="Status">Active</Descriptions.Item>\n</Descriptions>`,
    image: `import { Image } from "antd";\n\n<Image\n    width={240}\n    src="/media/project-preview.png"\n    alt="Preview of the project dashboard"\n/>`,
    popover: `import { Button, Popover } from "antd";\n\n<Popover title="Invite link" content="Only workspace members can open this link.">\n    <Button>Share details</Button>\n</Popover>`,
    segmented: `import { Segmented } from "antd";\n\n<Segmented\n    aria-label="Choose project view"\n    defaultValue="Board"\n    options={["Board", "List", "Calendar"]}\n/>`,
    statistic: `import { Statistic } from "antd";\n\n<Statistic title="Tasks complete" value={18} suffix="/ 24" />`,
    timeline: `import { Timeline } from "antd";\n\n<Timeline\n    items={[\n        { children: "Project created · Today" },\n        { children: "Design review · Tomorrow" },\n    ]}\n/>`,
    tooltip: `import { Button, Tooltip } from "antd";\n\n<Tooltip title="Only workspace owners can archive a project">\n    <Button>Archive information</Button>\n</Tooltip>`,
    tree: `import { Tree } from "antd";\n\n<Tree\n    aria-label="Project folder structure"\n    defaultExpandAll\n    treeData={[{ title: "Design", key: "design", children: [{ title: "Wireframes", key: "wireframes" }] }]}\n/>`,
    drawer: `import { Button, Drawer } from "antd";\nimport { useState } from "react";\n\nfunction ProjectDrawer() {\n    const [open, setOpen] = useState(false);\n    return (\n        <>\n            <Button onClick={() => setOpen(true)}>Open project details</Button>\n            <Drawer title="Project details" open={open} onClose={() => setOpen(false)}>\n                <p>Owner: Ari</p>\n            </Drawer>\n        </>\n    );\n}`, 
    app: `import { App, Button } from "antd";\n\nfunction SaveAction() {\n    const { message } = App.useApp();\n    return <Button onClick={() => message.success("Project saved")}>Save</Button>;\n}\n\n<App><SaveAction /></App>`,
    affix: `import { Affix, Button } from "antd";\n\n<Affix offsetTop={16}>\n    <Button type="primary">Create project</Button>\n</Affix>`,
};

const proExamples = {
    "pro-layout": `import { ProLayout } from "@ant-design/pro-components";\n\nconst menuData = [{ path: "/projects", name: "Projects" }];\n\n<ProLayout\n    title="Northstar Workspace"\n    location={{ pathname: "/projects" }}\n    menuDataRender={() => menuData}\n>\n    <main>Project pages render here.</main>\n</ProLayout>`,
    "pro-form": `import { ProForm, ProFormText } from "@ant-design/pro-components";\n\n<ProForm onFinish={async (values) => { console.log(values); return true; }}>\n    <ProFormText\n        name="projectName"\n        label="Project name"\n        placeholder="Example: Customer portal"\n        rules={[{ required: true, message: "Enter a project name." }]}\n    />\n</ProForm>`,
    "pro-table": `import { ProTable } from "@ant-design/pro-components";\n\n<ProTable\n    rowKey="id"\n    columns={[{ title: "Project", dataIndex: "name" }, { title: "Owner", dataIndex: "owner" }]}\n    request={async () => ({\n        data: [{ id: "p1", name: "Website refresh", owner: "Ari" }],\n        success: true,\n        total: 1,\n    })}\n/>`,
    "pro-descriptions": `import { ProDescriptions } from "@ant-design/pro-components";\n\n<ProDescriptions\n    title="Project details"\n    column={2}\n    dataSource={{ name: "Website refresh", owner: "Ari", status: "Active" }}\n    columns={[\n        { title: "Name", dataIndex: "name" },\n        { title: "Owner", dataIndex: "owner" },\n        { title: "Status", dataIndex: "status" },\n    ]}\n/>`,
    "pro-list": `import { ProList } from "@ant-design/pro-components";\n\n<ProList\n    rowKey="id"\n    dataSource={[{ id: "p1", name: "Website refresh", owner: "Ari" }]}\n    metas={{\n        title: { dataIndex: "name" },\n        description: { dataIndex: "owner", title: "Owner" },\n    }}\n/>`,
    "editable-pro-table": `import { EditableProTable } from "@ant-design/pro-components";\nimport { useState } from "react";\n\nfunction TeamTable() {\n    const [rows, setRows] = useState([{ id: "1", name: "Ari", role: "Designer" }]);\n    return (\n        <EditableProTable\n            rowKey="id"\n            value={rows}\n            onChange={setRows}\n            recordCreatorProps={{ position: "bottom", record: () => ({ id: Date.now().toString() }) }}\n            columns={[{ title: "Name", dataIndex: "name" }, { title: "Role", dataIndex: "role" }]}\n        />\n    );\n}`,
};

const toTitle = (value = "") =>
    value
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

const getExample = (item) => {
    const slug = item.path.split("/").at(-1);
    if (topicExamples[slug]) return topicExamples[slug];
    if (utilityExamples[slug]) return utilityExamples[slug];
    if (proExamples[slug]) return proExamples[slug];
    if (exampleOverrides[slug]) return exampleOverrides[slug];

    const componentName = item.label.replace(/\s*\(deprecated\)/i, "");
    return `import { ${componentName} } from "antd";\n\n// Start with the smallest useful example.\n<${componentName}>\n    {/* Add the content or child components your screen needs. */}\n</${componentName}>`;
};

const getReference = (item) => {
    const slug = item.path.split("/").at(-1);
    if (item.path === "/foundations" || item.path.startsWith("/foundations/")) {
        return "https://ant.design/docs/spec/values/";
    }
    if (item.path === "/theming" || item.path.startsWith("/theming/")) {
        return "https://ant.design/docs/react/customize-theme/";
    }
    if (item.path === "/utilities" || item.path.startsWith("/utilities/")) {
        return "https://ant.design/docs/react/getting-started/";
    }
    if (item.path === "/components" || item.path.startsWith("/components/")) {
        if (item.children || slug === "border-beam" || slug === "util") {
            return "https://ant.design/components/overview/";
        }
        const docsSlug = slug === "listy" ? "list" : slug;
        return `https://ant.design/components/${docsSlug}/`;
    }
    return "https://procomponents.ant.design/en-US/components/";
};

export const getLesson = (pathname) => {
    const item = navigationItems.find((entry) => entry.path === pathname);
    if (!item || item.id === "home") return null;

    const slug = item.path.split("/").at(-1);
    const parentLabel = item.parent?.label ?? "Design system";
    const isComponent = item.path.startsWith("/components/") && !item.children;
    const isOverview = Boolean(item.children);
    const foundation = item.path.startsWith("/foundations/") ? foundationNotes[slug] : null;
    const summary =
        foundation?.summary ??
        topicSummaries[slug] ??
        customSummaries[slug] ??
        componentDescriptions[slug] ??
        overviewSummaries[item.path] ??
        utilityNotes[slug] ??
        `${item.label} is part of ${parentLabel}. This page explains what it is for, how to choose it, and how to begin with a small example.`;
    const example = foundation?.code ?? getExample(item);
    const childLinks = item.children ?? [];
    const pathSegments = item.path.split("/").filter(Boolean);
    const ancestors = pathSegments
        .slice(0, -1)
        .map((_, index) => {
            const ancestorPath = `/${pathSegments.slice(0, index + 1).join("/")}`;
            return navigationItems.find((entry) => entry.path === ancestorPath);
        })
        .filter(Boolean);
    const keyIdeas = topicNotes[slug] ?? [
        `Start by identifying the user task that ${item.label} needs to support.`,
        "Choose the simplest API and data shape that solves that task.",
        "Test loading, empty, error, disabled, keyboard, and narrow-screen states before calling the example complete.",
    ];

    return {
        ...item,
        slug,
        parentLabel,
        isComponent,
        isOverview,
        isPro: item.path.startsWith("/pro-components"),
        summary,
        example,
        exampleDescription: foundation?.example ?? `This example introduces ${item.label} in a small, readable setting. Replace the sample content with your application's real data and state.`,
        keyIdeas,
        childLinks,
        ancestors,
        reference: getReference(item),
        title: item.label.replace(/\s*\(deprecated\)/i, ""),
        sectionTitle: toTitle(parentLabel),
    };
};

export { navigationItems };
