import { useRef, useState } from "react";
import { SearchOutlined } from "@ant-design/icons";
import {
    App as AntdApp,
    Affix,
    Anchor,
    AutoComplete,
    Avatar,
    Badge,
    Breadcrumb,
    Button,
    Calendar,
    Card,
    Carousel,
    Cascader,
    Col,
    ColorPicker,
    Collapse,
    ConfigProvider,
    Descriptions,
    Divider,
    Drawer,
    Dropdown,
    Empty,
    Flex,
    FloatButton,
    Form,
    Image,
    Input,
    InputNumber,
    Layout,
    List,
    Listy,
    Masonry,
    message as antdMessage,
    Menu,
    Mentions,
    Modal,
    notification as antdNotification,
    Popconfirm,
    Popover,
    QRCode,
    Radio,
    Result,
    Row,
    Segmented,
    Skeleton,
    Slider,
    Space,
    Spin,
    Splitter,
    Steps,
    Tag,
    TimePicker,
    Timeline,
    Tooltip,
    Tour,
    Transfer,
    Tree,
    TreeSelect,
    Typography,
    Upload,
    Watermark,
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

const AppFeedbackButton = () => {
    const { message } = AntdApp.useApp();

    return (
        <Button onClick={() => message.success("Project saved with App context")}>
            Save with App
        </Button>
    );
};

const ComponentDemo = ({ slug }) => {
    const [tourOpen, setTourOpen] = useState(false);
    const [showAllProjects, setShowAllProjects] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [transferKeys, setTransferKeys] = useState(["ari"]);
    const [form] = Form.useForm();
    const tourTarget = useRef(null);
    const [messageApi, messageContextHolder] = antdMessage.useMessage();
    const [notificationApi, notificationContextHolder] = antdNotification.useNotification();
    const withMessageHolder = (content) => <>{messageContextHolder}{content}</>;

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

    if (slug === "float-button") {
        return withMessageHolder(
            <FloatButton
                tooltip="Create a project"
                onClick={() => messageApi.info("Project action opened")}
            />
        );
    }

    if (slug === "icon") {
        return withMessageHolder(
            <Button
                icon={<SearchOutlined aria-hidden="true" />}
                aria-label="Search projects"
                onClick={() => messageApi.info("Search action selected")}
            />
        );
    }

    if (slug === "divider") {
        return (
            <>
                <Text strong>Workspace settings</Text>
                <Divider orientation="left">Member permissions</Divider>
                <Text>Choose who can invite other people.</Text>
            </>
        );
    }

    if (slug === "flex") {
        return withMessageHolder(
            <Flex justify="space-between" align="center" gap="middle" wrap>
                <Text>Project settings</Text>
                <Button type="primary" onClick={() => messageApi.success("Settings saved")}>
                    Save
                </Button>
            </Flex>
        );
    }

    if (slug === "grid") {
        return (
            <Row gutter={[12, 12]}>
                {projects.map((project) => (
                    <Col xs={24} sm={12} key={project.id}>
                        <Card size="small" title={project.name}>
                            Owner: {project.owner}
                        </Card>
                    </Col>
                ))}
            </Row>
        );
    }

    if (slug === "space") {
        return withMessageHolder(
            <Space wrap>
                <Button type="primary" onClick={() => messageApi.success("Saved")}>
                    Save
                </Button>
                <Button onClick={() => messageApi.info("No changes made")}>Cancel</Button>
            </Space>
        );
    }

    if (slug === "splitter") {
        return (
            <Splitter style={{ minHeight: 180, border: "1px solid var(--color-border)" }}>
                <Splitter.Panel min="30%">
                    <div style={{ padding: 16 }}>Project list</div>
                </Splitter.Panel>
                <Splitter.Panel min="35%">
                    <div style={{ padding: 16 }}>Selected project details</div>
                </Splitter.Panel>
            </Splitter>
        );
    }

    if (slug === "anchor") {
        return (
            <Anchor
                affix={false}
                items={[
                    { key: "overview", href: "#demo-overview", title: "Overview" },
                    { key: "members", href: "#demo-members", title: "Members" },
                ]}
            />
        );
    }

    if (slug === "breadcrumb") {
        return (
            <Breadcrumb
                items={[
                    { title: "Workspace" },
                    { title: "Projects" },
                    { title: "Website refresh" },
                ]}
            />
        );
    }

    if (slug === "dropdown") {
        return withMessageHolder(
            <Dropdown
                menu={{
                    items: [
                        {
                            key: "rename",
                            label: "Rename project",
                            onClick: () => messageApi.info("Rename selected"),
                        },
                        {
                            key: "archive",
                            label: "Archive project",
                            onClick: () => messageApi.info("Archive selected"),
                        },
                    ],
                }}
            >
                <Button>Project actions</Button>
            </Dropdown>
        );
    }

    if (slug === "menu") {
        return (
            <Menu
                mode="inline"
                selectedKeys={["projects"]}
                items={[{ key: "projects", label: "Projects" }, { key: "team", label: "Team" }]}
            />
        );
    }

    if (slug === "steps") {
        return (
            <Steps
                current={1}
                items={[{ title: "Account" }, { title: "Workspace" }, { title: "Review" }]}
            />
        );
    }

    if (slug === "auto-complete") {
        return (
            <AutoComplete
                aria-label="Choose an assignee"
                options={[{ value: "Ari" }, { value: "Dev" }]}
                placeholder="Search people"
                style={{ width: "100%" }}
            />
        );
    }

    if (slug === "cascader") {
        return (
            <Cascader
                aria-label="Choose an organization"
                options={[{
                    value: "design",
                    label: "Design",
                    children: [{ value: "product", label: "Product" }],
                }]}
                placeholder="Choose a team"
            />
        );
    }

    if (slug === "color-picker") {
        return <ColorPicker defaultValue="#3157d5" showText aria-label="Choose brand color" />;
    }

    if (slug === "input-number") {
        return <InputNumber min={1} max={20} defaultValue={3} aria-label="Team size" />;
    }

    if (slug === "mentions") {
        return (
            <Mentions
                aria-label="Write a project update"
                options={[{ value: "Ari" }, { value: "Dev" }]}
                placeholder="Write an update and mention a teammate"
            />
        );
    }

    if (slug === "radio") {
        return (
            <Radio.Group defaultValue="monthly" aria-label="Billing interval">
                <Radio value="monthly">Monthly</Radio>
                <Radio value="yearly">Yearly</Radio>
            </Radio.Group>
        );
    }

    if (slug === "slider") {
        return <Slider defaultValue={35} min={0} max={100} aria-label="Completion percentage" />;
    }

    if (slug === "time-picker") {
        return <TimePicker aria-label="Choose a meeting time" format="h:mm a" />;
    }

    if (slug === "transfer") {
        return (
            <Transfer
                dataSource={[{ key: "ari", title: "Ari" }, { key: "dev", title: "Dev" }]}
                targetKeys={transferKeys}
                onChange={setTransferKeys}
                render={(item) => item.title}
            />
        );
    }

    if (slug === "tree-select") {
        return (
            <TreeSelect
                aria-label="Choose a team"
                treeData={[{
                    title: "Design",
                    value: "design",
                    children: [{ title: "Product", value: "product" }],
                }]}
                placeholder="Select a team"
                style={{ width: "100%" }}
            />
        );
    }

    if (slug === "upload") {
        return (
            <Upload accept=".pdf,.png" maxCount={1} beforeUpload={() => false}>
                <Button>Select one project brief</Button>
            </Upload>
        );
    }

    if (slug === "avatar") {
        return (
            <Space>
                <Avatar aria-label="Ari Patel">AP</Avatar>
                <Avatar aria-label="Dev Malik">DM</Avatar>
                <Text>Ari Patel and Dev Malik</Text>
            </Space>
        );
    }

    if (slug === "badge") {
        return (
            <Badge count={3} overflowCount={9}>
                <Button aria-label="Notifications, 3 unread">Updates</Button>
            </Badge>
        );
    }

    if (slug === "calendar") {
        return <Calendar fullscreen={false} />;
    }

    if (slug === "card") {
        return (
            <Card title="Launch checklist" extra={<Button type="link">View tasks</Button>}>
                Review release notes and confirm the support handoff.
            </Card>
        );
    }

    if (slug === "carousel") {
        return (
            <Carousel arrows autoplay={false}>
                <Card>Plan the work</Card>
                <Card>Review progress</Card>
            </Carousel>
        );
    }

    if (slug === "collapse") {
        return (
            <Collapse
                items={[
                    { key: "1", label: "Workspace details", children: "Name, URL, and description." },
                    { key: "2", label: "Member permissions", children: "Roles and access rules." },
                ]}
            />
        );
    }

    if (slug === "descriptions") {
        return (
            <Descriptions
                title="Project details"
                bordered
                column={2}
                items={[
                    { key: "owner", label: "Owner", children: "Ari" },
                    { key: "status", label: "Status", children: "Active" },
                ]}
            />
        );
    }

    if (slug === "image") {
        return <Image width={240} src="/preview.png" alt="Preview of the Ant Design learning showcase" />;
    }

    if (slug === "popover") {
        return (
            <Popover title="Invite link" content="Only workspace members can open this link.">
                <Button>Share details</Button>
            </Popover>
        );
    }

    if (slug === "qr-code") {
        return <QRCode value="https://example.com/shared-project" status="active" />;
    }

    if (slug === "segmented") {
        return (
            <Segmented
                aria-label="Choose project view"
                defaultValue="Board"
                options={["Board", "List", "Calendar"]}
            />
        );
    }

    if (slug === "tag") {
        return (
            <Space wrap>
                <Tag color="blue">In progress</Tag>
                <Tag color="green">Approved</Tag>
                <Tag>Draft</Tag>
            </Space>
        );
    }

    if (slug === "timeline") {
        return (
            <Timeline
                items={[
                    { children: "Project created · Today" },
                    { children: "Design review · Tomorrow" },
                ]}
            />
        );
    }

    if (slug === "tooltip") {
        return (
            <Tooltip title="Only workspace owners can archive a project">
                <Button>Archive information</Button>
            </Tooltip>
        );
    }

    if (slug === "tree") {
        return (
            <Tree
                aria-label="Project folder structure"
                defaultExpandAll
                treeData={[{
                    title: "Design",
                    key: "design",
                    children: [{ title: "Wireframes", key: "wireframes" }],
                }]}
            />
        );
    }

    if (slug === "drawer") {
        return (
            <>
                <Button onClick={() => setDrawerOpen(true)}>Open project details</Button>
                <Drawer
                    title="Project details"
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                >
                    Owner: Ari
                </Drawer>
            </>
        );
    }

    if (slug === "modal") {
        return (
            <>
                <Button onClick={() => setModalOpen(true)}>Preview details</Button>
                <Modal
                    title="Project preview"
                    open={modalOpen}
                    onCancel={() => setModalOpen(false)}
                    footer={null}
                >
                    Check the project summary before sharing it with your team.
                </Modal>
            </>
        );
    }

    if (slug === "popconfirm") {
        return withMessageHolder(
            <Popconfirm
                title="Archive this project?"
                onConfirm={() => messageApi.success("Project archived")}
            >
                <Button>Archive project</Button>
            </Popconfirm>
        );
    }

    if (slug === "result") {
        return (
            <Result
                status="success"
                title="Project created"
                subTitle="Your team can start adding tasks."
                extra={<Button type="primary">Open project</Button>}
            />
        );
    }

    if (slug === "skeleton") {
        return <Skeleton active paragraph={{ rows: 3 }} />;
    }

    if (slug === "spin") {
        return <Spin tip="Loading project details..." />;
    }

    if (slug === "watermark") {
        return (
            <Watermark content="Internal preview">
                <div style={{ minHeight: 130, padding: 24 }}>Draft workspace content</div>
            </Watermark>
        );
    }

    if (slug === "affix") {
        return (
            <Affix offsetTop={16}>
                <Button type="primary">Create project</Button>
            </Affix>
        );
    }

    if (slug === "app") {
        return <AntdApp><AppFeedbackButton /></AntdApp>;
    }

    if (slug === "border-beam") {
        return (
            <Card
                style={{
                    border: "2px solid transparent",
                    background:
                        "linear-gradient(var(--color-surface), var(--color-surface)) padding-box, linear-gradient(120deg, #6d5ce7, #0b7770) border-box",
                }}
            >
                A subtle decorative border pattern
            </Card>
        );
    }

    if (slug === "config-provider") {
        return (
            <ConfigProvider theme={{ token: { colorPrimary: "#3157d5", borderRadius: 14 } }}>
                <Button type="primary">Scoped theme action</Button>
            </ConfigProvider>
        );
    }

    if (slug === "util") {
        return withMessageHolder(
            <Form
                form={form}
                layout="vertical"
                initialValues={{ projectName: "Website refresh" }}
                onFinish={() => messageApi.success("Project name is ready to save")}
            >
                <Form.Item
                    name="projectName"
                    label="Project name"
                    rules={[{ required: true, message: "Enter a project name." }]}
                >
                    <Input />
                </Form.Item>
                <Button htmlType="submit" type="primary">Validate project name</Button>
            </Form>
        );
    }

    return <Text type="secondary">No interactive preview is configured for this lesson yet.</Text>;
};

export default ComponentDemo;
