import { lazy, Suspense, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    Alert,
    Button,
    Card,
    Checkbox,
    Col,
    DatePicker,
    Divider,
    Form,
    Input,
    Pagination,
    Progress,
    Rate,
    Row,
    Select,
    Space,
    Spin,
    Statistic,
    Switch,
    Table,
    Tabs,
    Tag,
    Typography,
} from "antd";
import { ArrowRightOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { getLesson } from "../../data/lessonData";
import useThemeState from "../../hooks/useThemeState.js";
import styles from "./styles.module.css";

const { Paragraph, Text, Title } = Typography;
const ProDemo = lazy(() => import("../../components/proDemo"));
const ComponentDemo = lazy(() => import("../../components/componentDemo"));

const LiveExample = ({ lesson }) => {
    const [checked, setChecked] = useState(true);
    const [page, setPage] = useState(1);
    const [saved, setSaved] = useState(false);
    const { theme, setTheme } = useThemeState();

    if (lesson.isPro) {
        return (
            <Suspense fallback={<Spin aria-label="Loading Pro Components demo" />}>
                <ProDemo slug={lesson.slug} />
            </Suspense>
        );
    }

    if (lesson.slug === "dynamic-theme-switcher") {
        return (
            <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                <Select
                    aria-label="Choose the application theme"
                    value={theme}
                    onChange={setTheme}
                    options={[
                        { value: "light", label: "Light" },
                        { value: "dark", label: "Dark" },
                        { value: "high-contrast", label: "High contrast" },
                    ]}
                    style={{ width: "100%", maxWidth: "18rem" }}
                />
                <Alert
                    showIcon
                    type="info"
                    message={`The complete showcase is using the ${theme.replace("-", " ")} theme.`}
                    description="Use the selector in the top bar to change it again. Your choice is kept after refresh."
                />
            </Space>
        );
    }

    if (lesson.slug === "button") {
        return (
            <Space wrap>
                <Button type="primary" onClick={() => setSaved(true)}>
                    Save changes
                </Button>
                <Button onClick={() => setSaved(false)}>Reset preview</Button>
                {saved && <Text type="success">Saved in this preview.</Text>}
            </Space>
        );
    }

    if (lesson.slug === "switch") {
        return (
            <Space>
                <Switch checked={checked} onChange={setChecked} />
                <Text>Email updates are {checked ? "on" : "off"}.</Text>
            </Space>
        );
    }

    if (lesson.slug === "select") {
        return (
            <Select
                aria-label="Choose a project status"
                defaultValue="planning"
                options={[
                    { value: "planning", label: "Planning" },
                    { value: "active", label: "Active" },
                    { value: "complete", label: "Complete" },
                ]}
                style={{ width: "100%", maxWidth: "22rem" }}
            />
        );
    }

    if (lesson.slug === "input") {
        return <Input.Search aria-label="Search projects" placeholder="Try: mobile app" allowClear />;
    }

    if (lesson.slug === "tabs") {
        return (
            <Tabs
                items={[
                    { key: "summary", label: "Summary", children: <p>Three tasks are ready for review.</p> },
                    { key: "activity", label: "Activity", children: <p>The project was updated today.</p> },
                ]}
            />
        );
    }

    if (lesson.slug === "pagination") {
        return <Pagination current={page} total={84} pageSize={10} onChange={setPage} showSizeChanger />;
    }

    if (lesson.slug === "alert") {
        return <Alert type="success" showIcon message="Profile saved" description="Your changes are visible in this preview." />;
    }

    if (lesson.slug === "table") {
        return (
            <Table
                size="small"
                pagination={false}
                columns={[
                    { title: "Project", dataIndex: "name", key: "name" },
                    { title: "Status", dataIndex: "status", key: "status", render: (value) => <Tag color="blue">{value}</Tag> },
                ]}
                dataSource={[
                    { key: "p1", name: "Website refresh", status: "Active" },
                    { key: "p2", name: "Help center", status: "Planning" },
                ]}
            />
        );
    }

    if (lesson.slug === "form") {
        return (
            <Form layout="vertical" onFinish={() => setSaved(true)}>
                <Form.Item label="Project name" name="project" rules={[{ required: true, message: "Enter a project name." }]}>
                    <Input placeholder="Example: Customer portal" />
                </Form.Item>
                <Button type="primary" htmlType="submit">Create project</Button>
                {saved && <Text type="success">The sample form passed validation.</Text>}
            </Form>
        );
    }

    if (lesson.slug === "date-picker") return <DatePicker aria-label="Choose a project date" />;
    if (lesson.slug === "checkbox") return <Checkbox defaultChecked>Include archived projects</Checkbox>;
    if (lesson.slug === "rate") return <Rate defaultValue={4} aria-label="Rate this example" />;
    if (lesson.slug === "progress") return <Progress percent={68} status="active" />;
    if (lesson.slug === "statistic") return <Statistic title="Tasks completed" value={18} suffix="/ 24" />;
    if ([
        "typography", "layout", "masonry", "empty", "list", "listy", "tour", "message", "notification",
        "float-button", "icon", "divider", "flex", "grid", "space", "splitter",
        "anchor", "breadcrumb", "dropdown", "menu", "steps", "auto-complete", "cascader",
        "color-picker", "input-number", "mentions", "radio", "slider", "time-picker", "transfer",
        "tree-select", "upload", "avatar", "badge", "calendar", "card", "carousel", "collapse",
        "descriptions", "image", "popover", "qr-code", "segmented", "tag", "timeline", "tooltip",
        "tree", "drawer", "modal", "popconfirm", "result", "skeleton", "spin", "watermark",
        "affix", "app", "border-beam", "config-provider", "util",
    ].includes(lesson.slug)) {
        return (
            <Suspense fallback={<Spin aria-label={`Loading ${lesson.title} example`} />}>
                <ComponentDemo slug={lesson.slug} />
            </Suspense>
        );
    }

    return (
        <Card size="small" className={styles.previewCard}>
            <Space align="start">
                <CheckCircleOutlined className={styles.previewIcon} />
                <div>
                    <Text strong>{lesson.title} preview</Text>
                    <Paragraph type="secondary" className={styles.previewText}>
                        Review the example below, then open the official documentation for the full API and advanced options.
                    </Paragraph>
                </div>
            </Space>
        </Card>
    );
};

const Lesson = () => {
    const { pathname } = useLocation();
    const lesson = getLesson(pathname);

    if (!lesson) return null;

    return (
        <article className={styles.lesson} aria-labelledby="lesson-title">
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link to="/home">Home</Link>
                {lesson.ancestors.map((ancestor) => (
                    <span className={styles.breadcrumbItem} key={ancestor.path}>
                        <span aria-hidden="true">/</span>
                        <Link to={ancestor.path}>{ancestor.label}</Link>
                    </span>
                ))}
                <span className={styles.breadcrumbItem} aria-current="page">
                    <span aria-hidden="true">/</span>
                    <span>{lesson.title}</span>
                </span>
            </nav>

            <header className={styles.hero}>
                <p className={styles.eyebrow}>Ant Design learning guide</p>
                <Title id="lesson-title" level={1}>{lesson.title}</Title>
                <Paragraph className={styles.summary}>{lesson.summary}</Paragraph>
                {lesson.isComponent && <Tag color="blue">Component guide</Tag>}
                {lesson.isPro && (
                    <Alert
                        className={styles.versionNote}
                        type="info"
                        showIcon
                        message="Separate Pro package"
                        description="These examples use @ant-design/pro-components 3.x, which is installed in this project and is compatible with Ant Design 6. Pro Components are higher-level tools for common business workflows."
                    />
                )}
            </header>

            {lesson.isOverview ? (
                <section className={styles.section} aria-labelledby="learning-path-title">
                    <Title id="learning-path-title" level={2}>Start here: the learning path</Title>
                    <Paragraph>
                        This section is a small collection of related lessons. Read the short guide first, then open a topic below. Each lesson explains when to use the pattern, gives an example, and points to the official API reference.
                    </Paragraph>
                    <div className={styles.lessonGrid}>
                        {lesson.childLinks.map((child) => (
                            <Link className={styles.lessonLink} key={child.path} to={child.path}>
                                <span><strong>{child.label}</strong><small>{child.path}</small></span>
                                <ArrowRightOutlined aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </section>
            ) : (
                <>
                    <section className={styles.section} aria-labelledby="purpose-title">
                        <Title id="purpose-title" level={2}>What it is and when to use it</Title>
                        <Paragraph>{lesson.summary}</Paragraph>
                        <Paragraph>
                            Begin with the user task, not the component name. Choose this pattern when it makes that task easier to understand, complete, or recover from. If the task needs a different interaction, use a more suitable control and keep the same design language.
                        </Paragraph>
                    </section>

                    <section className={styles.section} aria-labelledby="ideas-title">
                        <Title id="ideas-title" level={2}>Key ideas, in plain language</Title>
                        <ol className={styles.ideaList}>
                            {lesson.keyIdeas.map((idea) => <li key={idea}>{idea}</li>)}
                        </ol>
                    </section>

                    <section className={styles.section} aria-labelledby="example-title">
                        <Title id="example-title" level={2}>A practical example</Title>
                        <Paragraph>{lesson.exampleDescription}</Paragraph>
                        <div className={styles.preview}>
                            <div className={styles.previewHeading}><Text strong>Try the example</Text><Text type="secondary">Changes here are local to this page.</Text></div>
                            <LiveExample lesson={lesson} />
                        </div>
                        <div className={styles.codeBlock}>
                            <div className={styles.codeHeading}><Text strong>Example code</Text><Text type="secondary">React + Ant Design</Text></div>
                            <pre><code>{lesson.example}</code></pre>
                        </div>
                    </section>

                    <section className={styles.section} aria-labelledby="steps-title">
                        <Title id="steps-title" level={2}>Build it step by step</Title>
                        <ol className={styles.ideaList}>
                            <li>Decide what the person should be able to do and what information they need first.</li>
                            <li>Import the component from <code>antd</code> and give it a clear label, value, and event handler.</li>
                            <li>Connect it to React state or a form so the visible value matches the application's data.</li>
                            <li>Check empty, loading, error, disabled, keyboard, and mobile states with realistic content.</li>
                        </ol>
                    </section>

                    <section className={styles.section} aria-labelledby="mistakes-title">
                        <Title id="mistakes-title" level={2}>Common mistakes and better fixes</Title>
                        <ul className={styles.ideaList}>
                            <li><strong>Using a placeholder as the only label.</strong> Add a visible label so the field remains understandable after typing.</li>
                            <li><strong>Showing only color to communicate a state.</strong> Add a text label or icon with a meaningful accessible name.</li>
                            <li><strong>Copying a demo without its state and validation.</strong> Wire the control to the real form or data, then handle success and failure explicitly.</li>
                            <li><strong>Testing only at desktop width.</strong> Try keyboard-only use and a narrow screen before shipping.</li>
                        </ul>
                    </section>

                    <section className={styles.section} aria-labelledby="practice-title">
                        <Title id="practice-title" level={2}>Practice task, with the answer</Title>
                        <Card className={styles.practiceCard}>
                            <Paragraph strong>Task: Make a project status control that clearly distinguishes Planning, Active, and Complete.</Paragraph>
                            <Paragraph>Answer: Use a Select with those three named options, give it a visible label such as “Project status,” store the selected value in form state, and show the current status as text. Do not rely only on three colors.</Paragraph>
                        </Card>
                    </section>

                    <section className={styles.section} aria-labelledby="accessibility-title">
                        <Title id="accessibility-title" level={2}>Accessibility and quality checklist</Title>
                        <Row gutter={[12, 12]}>
                            {["Every control has a visible or programmatic name.", "Keyboard focus is visible and follows a sensible order.", "Errors explain how to fix the problem.", "The content still works when zoomed and on a narrow screen."].map((item) => (
                                <Col xs={24} md={12} key={item}><Card size="small"><CheckCircleOutlined className={styles.checkIcon} /> {item}</Card></Col>
                            ))}
                        </Row>
                    </section>
                </>
            )}

            <Divider />
            <footer className={styles.references}>
                <Title level={2}>References and next steps</Title>
                <Paragraph>Use the official documentation for the full prop list, version notes, and advanced patterns. The example on this page is a learning starting point; adapt it to your application's data and accessibility needs.</Paragraph>
                <Space wrap>
                    <Button type="primary" href={lesson.reference} target="_blank" rel="noreferrer">Open official documentation</Button>
                    <Button href="https://github.com/ant-design/ant-design" target="_blank" rel="noreferrer">Ant Design source repository</Button>
                </Space>
            </footer>
        </article>
    );
};

export default Lesson;
