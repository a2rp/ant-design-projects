import { ArrowLeftOutlined, ArrowRightOutlined, ExportOutlined } from "@ant-design/icons";
import { Breadcrumb, Button, Card, Col, Divider, Row, Tag, Typography } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import ComponentPreview from "../../components/componentPreview";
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

const toCodeName = (name) =>
    name
        .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
        .toLowerCase();

const getCodeExample = (name) => {
    if (name === "Message") {
        return "import { message } from \"antd\";\n\nmessage.success(\"Changes saved\");";
    }

    if (name === "Notification") {
        return "import { notification } from \"antd\";\n\nnotification.info({\n  message: \"Report ready\",\n  description: \"Your report has finished generating.\",\n});";
    }

    if (name === "Icon") {
        return "import { QuestionCircleOutlined } from \"@ant-design/icons\";\n\n<QuestionCircleOutlined aria-label=\"Help\" />";
    }

    if (name === "Util") {
        return "import { ConfigProvider } from \"antd\";\n\n<ConfigProvider theme={{ token: { colorPrimary: \"#595959\" } }}>\n  <App />\n</ConfigProvider>";
    }

    return `import { ${name} } from "antd";\n\n<${name}>Example content</${name}>`;
};

const ComponentTopicPage = () => {
    const location = useLocation();
    const match = findRoute(siteData.navigation, location.pathname);
    const topic = match?.item;
    const category = match?.parents.at(-1);
    const componentList = category?.children ?? [];
    const currentIndex = componentList.findIndex((item) => item.path === location.pathname);
    const previous = currentIndex > 0 ? componentList[currentIndex - 1] : null;
    const next = currentIndex >= 0 ? componentList[currentIndex + 1] : null;
    const documentationHref = `https://ant.design/components/${toCodeName(topic?.label ?? "")}`;

    if (!topic || !category) {
        return <Typography.Paragraph>Component topic not found.</Typography.Paragraph>;
    }

    return (
        <article className={styles.page}>
            <Breadcrumb
                items={[
                    { title: <NavLink to="/">Home</NavLink> },
                    { title: <NavLink to="/components">Components</NavLink> },
                    { title: <NavLink to={category.path}>{category.label}</NavLink> },
                    { title: topic.label },
                ]}
            />

            <header className={styles.heading}>
                <Tag bordered={false}>{category.label}</Tag>
                <Typography.Title level={1}>{topic.label}</Typography.Title>
                <Typography.Paragraph>{topic.description}</Typography.Paragraph>
                <Button
                    href={documentationHref}
                    icon={<ExportOutlined />}
                    rel="noreferrer"
                    target="_blank"
                >
                    Open official documentation
                </Button>
            </header>

            <section aria-labelledby="example-title">
                <Typography.Title id="example-title" level={2}>
                    Interactive example
                </Typography.Title>
                <Typography.Paragraph>
                    Try the control, change its state, and compare the result with the
                    example code below.
                </Typography.Paragraph>
                <ComponentPreview componentName={topic.label} />
            </section>

            <section className={styles.explanation} aria-labelledby="usage-title">
                <Typography.Title id="usage-title" level={2}>
                    When to use {topic.label}
                </Typography.Title>
                <Typography.Paragraph>{topic.description}</Typography.Paragraph>
                <Typography.Paragraph>
                    Give the component a clear label and a predictable place in the page.
                    Keep its state and feedback understandable, and choose the smallest
                    pattern that supports the task.
                </Typography.Paragraph>
            </section>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={14}>
                    <Card className={styles.codeCard} title="Usage example">
                        <pre><code>{getCodeExample(topic.label)}</code></pre>
                    </Card>
                </Col>
                <Col xs={24} lg={10}>
                    <Card title="Quality checklist" className={styles.checklist}>
                        <ul>
                            <li>Use meaningful labels and instructions.</li>
                            <li>Keep keyboard focus visible and interaction reachable.</li>
                            <li>Show loading, success, empty, and error states when relevant.</li>
                            <li>Check the layout at narrow and wide viewport sizes.</li>
                        </ul>
                    </Card>
                </Col>
            </Row>

            <Divider />
            <nav className={styles.topicNavigation} aria-label="Component pages">
                {previous ? (
                    <NavLink to={previous.path}>
                        <ArrowLeftOutlined /> Previous: {previous.label}
                    </NavLink>
                ) : <span />}
                {next ? (
                    <NavLink to={next.path}>
                        Next: {next.label} <ArrowRightOutlined />
                    </NavLink>
                ) : <NavLink to="/components">Back to component directory</NavLink>}
            </nav>
        </article>
    );
};

export default ComponentTopicPage;
