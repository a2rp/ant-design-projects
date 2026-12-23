import { ArrowLeftOutlined, ArrowRightOutlined, ExportOutlined } from "@ant-design/icons";
import { Breadcrumb, Button, Card, Col, Divider, Row, Tag, Typography } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import ComponentPreview from "../../components/componentPreview";
import componentLessons from "../../data/componentLessons";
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

const ComponentTopicPage = () => {
    const location = useLocation();
    const match = findRoute(siteData.navigation, location.pathname);
    const topic = match?.item;
    const category = match?.parents.at(-1);
    const componentList = category?.children ?? [];
    const currentIndex = componentList.findIndex((item) => item.path === location.pathname);
    const previous = currentIndex > 0 ? componentList[currentIndex - 1] : null;
    const next = currentIndex >= 0 ? componentList[currentIndex + 1] : null;
    const lesson = componentLessons[topic?.label];
    const documentationSlug = topic?.label === "Util"
        ? "_util"
        : topic?.path.split("/").at(-1);
    const documentationHref = `https://ant.design/components/${documentationSlug}`;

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
                <Typography.Paragraph>{lesson?.purpose ?? topic.description}</Typography.Paragraph>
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
                <ComponentPreview categoryName={category.label} componentName={topic.label} />
            </section>

            <section className={styles.explanation} aria-labelledby="usage-title">
                <Typography.Title id="usage-title" level={2}>
                    When to use {topic.label}
                </Typography.Title>
                <Typography.Paragraph>{lesson?.purpose ?? topic.description}</Typography.Paragraph>
            </section>

            <Row gutter={[16, 16]}>
                <Col xs={24} lg={14}>
                    <Card className={styles.codeCard} title="Usage example">
                        <pre><code>{lesson?.example ?? `import { ${topic.label} } from "antd";`}</code></pre>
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

            {lesson && (
                <Card className={styles.codeCard} title="Practice task and answer">
                    <Typography.Paragraph>
                        <Typography.Text strong>Task: </Typography.Text>{lesson.practice}
                    </Typography.Paragraph>
                    <Typography.Paragraph>
                        <Typography.Text strong>Answer: </Typography.Text>{lesson.answer}
                    </Typography.Paragraph>
                </Card>
            )}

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
