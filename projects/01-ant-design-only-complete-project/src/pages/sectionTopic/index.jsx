import { useMemo } from "react";
import { ArrowLeftOutlined, ArrowRightOutlined, ExportOutlined } from "@ant-design/icons";
import { Alert, Breadcrumb, Button, Card, Col, Divider, Flex, Row, Tag, Typography } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import lessonContent from "../../data/lessonContent.js";
import siteData from "../../data/siteData.json";
import styles from "./styles.module.css";

const findRoute = (items, pathname, parents = []) => {
    for (const item of items) {
        if (item.path === pathname) {
            return { item, parents };
        }

        if (item.children?.length) {
            const result = findRoute(item.children, pathname, [...parents, item]);

            if (result) {
                return result;
            }
        }
    }

    return null;
};

const sampleMarkup = {
    "design-values": "Use a clear hierarchy, consistent spacing, and purpose-based color roles.",
    colors: "Use semantic tokens such as colorText, colorBgContainer, and colorPrimary.",
    typography: "Use semantic headings in order: h1 for the page, then h2 for sections.",
    "layout-and-grid": "<Row gutter={[16, 16]}><Col xs={24} md={12}>Content</Col></Row>",
    icons: "<SearchOutlined aria-label=\"Search\" />",
    "motion-and-transitions": "Respect the reduced-motion preference and keep transitions brief.",
    accessibility: "<label htmlFor=\"email\">Email address</label>\n<Input id=\"email\" type=\"email\" />",
    "config-provider": "<ConfigProvider theme={{ algorithm: theme.darkAlgorithm }}><App /></ConfigProvider>",
    "design-tokens": "<ConfigProvider theme={{ token: { colorPrimary: '#595959', borderRadius: 8 } }}>",
    "theme-algorithms": "theme={{ algorithm: theme.darkAlgorithm }}",
    "light-and-dark": "const algorithm = mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm;",
    "component-tokens": "theme={{ components: { Button: { borderRadius: 8 } } }}",
    "runtime-theme-switching": "<Switch checked={isDark} onChange={setIsDark} />",
    "persistence-and-accessibility": "localStorage.setItem('theme', nextTheme);",
    "form-validation": "<Form.Item name=\"email\" rules={[{ required: true, type: 'email' }]}><Input /></Form.Item>",
    "table-filtering-and-pagination": "<Table columns={columns} dataSource={rows} pagination={{ pageSize: 10 }} />",
    "overlays-and-feedback": "Use Modal for a decision, Drawer for supporting content, and message for brief confirmation.",
    "responsive-composition": "<Col xs={24} sm={12} xl={8}>Responsive content</Col>",
    localization: "<ConfigProvider locale={enUS}><App /></ConfigProvider>",
    "reusable-patterns": "Compose small components around a clear page task and share tokens through ConfigProvider.",
};

const learningDetails = {
    "design-values": ["Clarity", "Consistency", "Hierarchy", "Feedback"],
    colors: ["Use semantic color roles", "Keep text contrast readable", "Provide a non-color state cue"],
    typography: ["Use semantic heading levels", "Keep body text readable", "Use text styles consistently"],
    "layout-and-grid": ["Use responsive column spans", "Keep spacing consistent", "Avoid horizontal overflow"],
    icons: ["Choose recognizable icons", "Pair unfamiliar icons with labels", "Give icon-only actions accessible names"],
    "motion-and-transitions": ["Animate state changes briefly", "Avoid motion that blocks tasks", "Respect reduced-motion settings"],
    accessibility: ["Label every control", "Keep keyboard focus visible", "Announce errors and status changes"],
    "config-provider": ["Place ConfigProvider near the application root", "Keep global theme configuration centralized", "Pass locale and component defaults explicitly"],
    "design-tokens": ["Use global tokens for shared roles", "Use alias tokens for component relationships", "Use component tokens for focused changes"],
    "theme-algorithms": ["Choose an algorithm for the appearance mode", "Override only tokens that need a brand value", "Check contrast after overriding colors"],
    "light-and-dark": ["Keep the same semantic roles across modes", "Test text, borders, surfaces, and overlays", "Persist the selected mode when appropriate"],
    "component-tokens": ["Scope overrides to the component", "Prefer tokens over internal selectors", "Verify hover, focus, disabled, and selected states"],
    "runtime-theme-switching": ["Store one clear mode value", "Update ConfigProvider from that value", "Avoid flashing the wrong mode on startup"],
    "persistence-and-accessibility": ["Handle unavailable storage safely", "Keep the switch label understandable", "Maintain contrast in both modes"],
    "form-validation": ["Explain required fields before submission", "Show errors next to their fields", "Preserve entered values when validation fails"],
    "table-filtering-and-pagination": ["Use stable record keys", "Make active filters visible", "Keep pagination state clear"],
    "overlays-and-feedback": ["Choose an overlay based on task importance", "Provide a clear close or cancel action", "Do not rely on color alone for feedback"],
    "responsive-composition": ["Start with narrow screens", "Use responsive Grid spans", "Keep controls usable at touch sizes"],
    localization: ["Set the locale at the application level", "Format dates and numbers consistently", "Allow labels to grow without clipping"],
    "reusable-patterns": ["Share behavior and accessibility", "Keep page-specific data outside generic controls", "Document the component contract"],
};

const getReference = (sectionId, slug) => {
    if (sectionId === "theming") {
        return siteData.references.theming;
    }

    if (sectionId === "pro-components") {
        return siteData.references.proComponents;
    }

    if (sectionId === "foundations") {
        return siteData.references.foundations;
    }

    return {
        label: "Ant Design documentation",
        href: `https://ant.design/docs/react/${slug}`,
    };
};

const SectionTopicPage = () => {
    const location = useLocation();
    const match = useMemo(() => findRoute(siteData.navigation, location.pathname), [location.pathname]);
    const topic = match?.item;
    const section = match?.parents.at(-1);
    const topicList = section?.children ?? [];
    const topicIndex = topicList.findIndex((item) => item.path === location.pathname);
    const previous = topicIndex > 0 ? topicList[topicIndex - 1] : null;
    const next = topicIndex >= 0 ? topicList[topicIndex + 1] : null;
    const slug = location.pathname.split("/").at(-1);
    const lesson = lessonContent[slug];
    const reference = section ? getReference(section.id, slug) : siteData.references.antDesign;
    const checklist = lesson?.checklist ?? learningDetails[slug] ?? ["Understand the purpose", "Use an appropriate example", "Check accessibility and responsive behavior"];
    const code = lesson?.example ?? sampleMarkup[slug] ?? "Use the component API for the task and keep the behavior easy to understand.";

    if (!topic || !section) {
        return <Alert type="warning" message="Learning topic not found" />;
    }

    return (
        <article className={styles.page}>
            <Breadcrumb
                items={[
                    { title: <NavLink to="/">Home</NavLink> },
                    { title: <NavLink to={section.path}>{section.label}</NavLink> },
                    { title: topic.label },
                ]}
            />

            <header className={styles.heading}>
                <Tag bordered={false}>{section.label}</Tag>
                <Typography.Title level={1}>{topic.label}</Typography.Title>
                <Typography.Paragraph>{topic.description}</Typography.Paragraph>
                <Button href={reference.href} icon={<ExportOutlined />} rel="noreferrer" target="_blank">
                    Read official reference
                </Button>
            </header>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={15}>
                    <Card title="What to understand" className={styles.lessonCard}>
                        <Typography.Paragraph>
                            {lesson?.concept ?? topic.description}
                        </Typography.Paragraph>
                        <Typography.Paragraph>
                            {lesson?.when ?? "Start with the purpose, inspect the example, then adapt it to the information and actions in your own interface."}
                        </Typography.Paragraph>
                        <Flex vertical gap="small">
                            {checklist.map((item) => <Typography.Text key={item}>• {item}</Typography.Text>)}
                        </Flex>
                    </Card>
                </Col>
                <Col xs={24} lg={9}>
                    <Card title="Example" className={styles.lessonCard}>
                        <pre className={styles.code}><code>{code}</code></pre>
                        <Typography.Paragraph type="secondary">
                            Keep the example small while learning the pattern. Add validation, loading, and error states when the real task needs them.
                        </Typography.Paragraph>
                    </Card>
                </Col>
            </Row>

            <section className={styles.practice} aria-labelledby="practice-title">
                <Typography.Title id="practice-title" level={2}>Practice and check your result</Typography.Title>
                <Typography.Paragraph>
                    {lesson?.practice ?? "Build a small example for this topic, then check each item below."}
                </Typography.Paragraph>
                <Card className={styles.lessonCard}>
                    <Typography.Paragraph strong>Answer</Typography.Paragraph>
                    <Typography.Paragraph>{lesson?.answer ?? "Use the checklist to verify the example."}</Typography.Paragraph>
                    {lesson?.commonMistake ? <Alert type="warning" showIcon message="Common mistake" description={lesson.commonMistake} /> : null}
                    <ul>{checklist.map((item) => <li key={item}>{item}</li>)}</ul>
                </Card>
            </section>

            <Divider />
            <nav className={styles.topicNavigation} aria-label={`${section.label} topic pages`}>
                {previous ? <NavLink to={previous.path}><ArrowLeftOutlined /> Previous: {previous.label}</NavLink> : <span />}
                {next ? <NavLink to={next.path}>Next: {next.label} <ArrowRightOutlined /></NavLink> : <NavLink to={section.path}>Back to {section.label}</NavLink>}
            </nav>
        </article>
    );
};

export default SectionTopicPage;
