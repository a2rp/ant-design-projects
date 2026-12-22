import { useRef, useState } from "react";
import {
    Button,
    Card,
    Empty,
    Layout,
    List,
    Listy,
    Masonry,
    message as antdMessage,
    notification as antdNotification,
    Tour,
    Typography,
} from "antd";

const { Content, Footer, Header, Sider } = Layout;
const { Paragraph, Text, Title } = Typography;

const projects = [
    { id: "p1", name: "Website refresh", owner: "Ari" },
    { id: "p2", name: "Help center", owner: "Dev" },
    { id: "p3", name: "Mobile app", owner: "Mina" },
];

const masonryItems = [
    { key: "brief", title: "Project brief", height: 150 },
    { key: "research", title: "Research notes", height: 210 },
    { key: "review", title: "Review tasks", height: 175 },
];

const ComponentDemo = ({ slug }) => {
    const [tourOpen, setTourOpen] = useState(false);
    const [showAllProjects, setShowAllProjects] = useState(false);
    const tourTarget = useRef(null);
    const [messageApi, messageContextHolder] = antdMessage.useMessage();
    const [notificationApi, notificationContextHolder] = antdNotification.useNotification();

    if (slug === "typography") {
        return (
            <article>
                <Title level={3}>Project overview</Title>
                <Paragraph>
                    Review the goal, owner, and current progress before the next team check-in.
                </Paragraph>
                <Text type="secondary">Updated today</Text>
            </article>
        );
    }

    if (slug === "layout") {
        return (
            <Layout style={{ minHeight: 300, border: "1px solid var(--color-border)" }}>
                <Sider theme="light" width={150}>
                    <div style={{ padding: 16 }}>Project menu</div>
                </Sider>
                <Layout>
                    <Header style={{ color: "inherit" }}>Workspace</Header>
                    <Content style={{ padding: 24 }}>Project content goes here.</Content>
                    <Footer>Workspace help and legal links</Footer>
                </Layout>
            </Layout>
        );
    }

    if (slug === "masonry") {
        return (
            <Masonry
                columns={{ xs: 1, sm: 2, lg: 3 }}
                gutter={16}
                items={masonryItems.map((item) => ({ ...item, data: item }))}
                itemRender={({ data }) => (
                    <Card title={data.title} size="small">
                        Open this project item to review its details.
                    </Card>
                )}
            />
        );
    }

    if (slug === "empty") {
        if (showAllProjects) {
            return (
                <Listy
                    rowKey="id"
                    items={projects}
                    itemRender={(project) => (
                        <article style={{ display: "grid", gap: 4, padding: 12 }}>
                            <strong>{project.name}</strong>
                            <span>Owner: {project.owner}</span>
                        </article>
                    )}
                />
            );
        }

        return (
            <Empty description="No projects match these filters">
                <Button type="primary" onClick={() => setShowAllProjects(true)}>
                    Clear filters
                </Button>
            </Empty>
        );
    }

    if (slug === "list") {
        return (
            <List
                header="Projects (legacy List example)"
                dataSource={projects}
                rowKey="id"
                renderItem={(project) => (
                    <List.Item extra={project.owner}>
                        <List.Item.Meta title={project.name} description={project.owner} />
                    </List.Item>
                )}
            />
        );
    }

    if (slug === "listy") {
        return (
            <Listy
                height={240}
                virtual
                rowKey="id"
                items={projects}
                itemRender={(project) => (
                    <article style={{ display: "grid", gap: 4, padding: 12 }}>
                        <strong>{project.name}</strong>
                        <span>Owner: {project.owner}</span>
                    </article>
                )}
            />
        );
    }

    if (slug === "tour") {
        return (
            <>
                <Button ref={tourTarget} onClick={() => setTourOpen(true)}>
                    Create a project
                </Button>
                <Tour
                    open={tourOpen}
                    onClose={() => setTourOpen(false)}
                    steps={[
                        {
                            title: "Start here",
                            description: "This button starts a new project in your workspace.",
                            target: () => tourTarget.current,
                        },
                    ]}
                />
            </>
        );
    }

    if (slug === "message") {
        return (
            <>
                {messageContextHolder}
                <Button onClick={() => messageApi.success("Project saved")}>Save project</Button>
            </>
        );
    }

    if (slug === "notification") {
        return (
            <>
                {notificationContextHolder}
                <Button
                    onClick={() =>
                        notificationApi.success({
                            title: "Invitation sent",
                            description: "Ari can now open the project workspace.",
                        })
                    }
                >
                    Invite teammate
                </Button>
            </>
        );
    }

    return <Text type="secondary">No interactive preview is configured for this lesson yet.</Text>;
};

export default ComponentDemo;
