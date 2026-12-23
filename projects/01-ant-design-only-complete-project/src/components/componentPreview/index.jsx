import { useState } from "react";
import * as Antd from "antd";
import {
    CheckOutlined,
    PlusOutlined,
    QuestionCircleOutlined,
} from "@ant-design/icons";
import styles from "./styles.module.css";

const sampleRows = [
    { key: "1", name: "Northstar", status: "Active", seats: 24 },
    { key: "2", name: "Fieldnotes", status: "Review", seats: 12 },
    { key: "3", name: "Studio North", status: "Active", seats: 8 },
];

const sampleTree = [
    { title: "Foundations", key: "foundations", children: [{ title: "Colors", key: "colors" }] },
    { title: "Components", key: "components", children: [{ title: "Data Entry", key: "data-entry" }] },
];

const ComponentPreview = ({ componentName }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [messageApi, messageContextHolder] = Antd.message.useMessage();
    const [notificationApi, notificationContextHolder] = Antd.notification.useNotification();
    const { Button, Card, Col, Input, Layout, Row, Space, Typography } = Antd;
    const sampleOptions = [
        { label: "Planning", value: "planning" },
        { label: "In progress", value: "in-progress" },
        { label: "Complete", value: "complete" },
    ];

    const renderPreview = () => {
        switch (componentName) {
            case "Button":
                return <Space wrap><Button type="primary">Save changes</Button><Button>Cancel</Button><Button type="dashed">Add item</Button><Button type="text">Learn more</Button></Space>;
            case "FloatButton":
                return <Button shape="circle" icon={<PlusOutlined />} aria-label="Create item" />;
            case "Icon":
                return <Space><QuestionCircleOutlined /><CheckOutlined /><PlusOutlined /><Typography.Text>Ant Design Icons are separate React components.</Typography.Text></Space>;
            case "Typography":
                return <Space direction="vertical"><Typography.Title level={3}>Clear page hierarchy</Typography.Title><Typography.Paragraph>Use semantic headings and readable text to organize content.</Typography.Paragraph><Typography.Link href="https://ant.design/components/typography/">Typography link</Typography.Link></Space>;
            case "Divider":
                return <><Typography.Text>Account details</Typography.Text><Antd.Divider /><Typography.Text type="secondary">Billing preferences</Typography.Text></>;
            case "Flex":
                return <Antd.Flex gap="small" wrap><Antd.Tag>One</Antd.Tag><Antd.Tag>Two</Antd.Tag><Antd.Tag>Three</Antd.Tag></Antd.Flex>;
            case "Grid":
                return <Row gutter={[8, 8]}>{[1, 2, 3, 4].map((item) => <Col key={item} span={6}><Card size="small">Column {item}</Card></Col>)}</Row>;
            case "Layout":
                return <Layout><Layout.Header style={{ color: "white" }}>Header</Layout.Header><Layout.Content style={{ padding: 16 }}>Page content</Layout.Content><Layout.Footer>Footer</Layout.Footer></Layout>;
            case "Masonry":
                return <Row gutter={[8, 8]}>{["Short card", "A taller example card with a second line", "Another card", "Responsive content"].map((item) => <Col key={item} xs={12} md={6}><Card size="small">{item}</Card></Col>)}</Row>;
            case "Space":
                return <Space wrap><Button type="primary">Primary action</Button><Button>Secondary action</Button><Typography.Link href="#space-example">Related link</Typography.Link></Space>;
            case "Splitter":
                return <Antd.Splitter style={{ height: 160 }}><Antd.Splitter.Panel>Navigation panel</Antd.Splitter.Panel><Antd.Splitter.Panel>Main content panel</Antd.Splitter.Panel></Antd.Splitter>;
            case "Anchor":
                return <Antd.Anchor items={[{ key: "overview", href: "#overview", title: "Overview" }, { key: "examples", href: "#examples", title: "Examples" }]} />;
            case "Breadcrumb":
                return <Antd.Breadcrumb items={[{ title: "Home" }, { title: "Components" }, { title: "Button" }]} />;
            case "Dropdown":
                return <Antd.Dropdown menu={{ items: [{ key: "edit", label: "Edit" }, { key: "duplicate", label: "Duplicate" }, { key: "archive", label: "Archive" }] }}><Button>Actions</Button></Antd.Dropdown>;
            case "Menu":
                return <Antd.Menu mode="horizontal" items={[{ key: "overview", label: "Overview" }, { key: "activity", label: "Activity" }, { key: "settings", label: "Settings" }]} />;
            case "Pagination":
                return <Antd.Pagination defaultCurrent={2} total={80} showSizeChanger />;
            case "Steps":
                return <Antd.Steps current={1} items={[{ title: "Account" }, { title: "Profile" }, { title: "Review" }]} />;
            case "Tabs":
                return <Antd.Tabs items={[{ key: "details", label: "Details", children: "Project details and settings." }, { key: "members", label: "Members", children: "People who can access this project." }]} />;
            case "AutoComplete":
                return <Antd.AutoComplete options={sampleOptions} placeholder="Choose a status" style={{ width: 240 }} />;
            case "Cascader":
                return <Antd.Cascader options={[{ value: "design", label: "Design", children: [{ value: "tokens", label: "Tokens" }] }, { value: "components", label: "Components", children: [{ value: "buttons", label: "Buttons" }] }]} placeholder="Select a topic" />;
            case "Checkbox":
                return <Space direction="vertical"><Antd.Checkbox>Include archived records</Antd.Checkbox><Antd.Checkbox defaultChecked>Send a weekly summary</Antd.Checkbox></Space>;
            case "ColorPicker":
                return <Antd.ColorPicker defaultValue="#595959" showText />;
            case "DatePicker":
                return <Space wrap><Antd.DatePicker /><Antd.DatePicker.RangePicker /></Space>;
            case "Form":
                return <Antd.Form layout="vertical" style={{ maxWidth: 360 }}><Antd.Form.Item label="Project name" name="project" rules={[{ required: true }]}><Input placeholder="Enter a project name" /></Antd.Form.Item><Antd.Form.Item label="Status" name="status"><Antd.Select options={sampleOptions} placeholder="Choose a status" /></Antd.Form.Item><Button type="primary" htmlType="submit">Save project</Button></Antd.Form>;
            case "Input":
                return <Space direction="vertical" style={{ width: "100%", maxWidth: 360 }}><Input placeholder="Project name" /><Input.Search placeholder="Search projects" enterButton="Search" /><Input.TextArea rows={3} placeholder="Add a short description" /></Space>;
            case "InputNumber":
                return <Antd.InputNumber min={1} max={100} defaultValue={12} addonAfter="seats" />;
            case "Mentions":
                return <Antd.Mentions options={[{ value: "ashish", label: "Ashish Ranjan" }, { value: "design", label: "Design team" }]} placeholder="Write a note and mention someone" />;
            case "Radio":
                return <Antd.Radio.Group options={[{ label: "Monthly", value: "monthly" }, { label: "Yearly", value: "yearly" }]} defaultValue="monthly" />;
            case "Rate":
                return <Antd.Rate defaultValue={4} />;
            case "Select":
                return <Antd.Select mode="multiple" allowClear style={{ width: 280 }} defaultValue={["planning"]} options={sampleOptions} placeholder="Choose statuses" />;
            case "Slider":
                return <Antd.Slider defaultValue={40} style={{ width: 280 }} />;
            case "Switch":
                return <Space><Antd.Switch defaultChecked /><Typography.Text>Notifications enabled</Typography.Text></Space>;
            case "TimePicker":
                return <Antd.TimePicker.RangePicker />;
            case "Transfer":
                return <Antd.Transfer dataSource={[{ key: "1", title: "Design" }, { key: "2", title: "Engineering" }, { key: "3", title: "Support" }]} render={(item) => item.title} />;
            case "TreeSelect":
                return <Antd.TreeSelect treeData={sampleTree} placeholder="Select a topic" style={{ width: 260 }} />;
            case "Upload":
                return <Antd.Upload beforeUpload={() => false}><Button>Choose a file</Button></Antd.Upload>;
            case "Avatar":
                return <Space><Antd.Avatar>AR</Antd.Avatar><Antd.Avatar shape="square">DS</Antd.Avatar><Antd.Avatar.Group><Antd.Avatar>A</Antd.Avatar><Antd.Avatar>B</Antd.Avatar><Antd.Avatar>C</Antd.Avatar></Antd.Avatar.Group></Space>;
            case "Badge":
                return <Space size="large"><Antd.Badge count={5}><Antd.Avatar shape="square" /></Antd.Badge><Antd.Badge status="success" text="Complete" /></Space>;
            case "Calendar":
                return <Antd.Calendar fullscreen={false} />;
            case "Card":
                return <Card title="Project overview" extra={<Typography.Link href="#card-details">Details</Typography.Link>} style={{ maxWidth: 380 }}>Track project status, owners, and recent activity in one compact panel.</Card>;
            case "Carousel":
                return <Antd.Carousel arrows><div className={styles.slide}>First update</div><div className={styles.slide}>Second update</div><div className={styles.slide}>Third update</div></Antd.Carousel>;
            case "Collapse":
                return <Antd.Collapse items={[{ key: "1", label: "What is this pattern?", children: "Collapse reveals supporting content when a reader asks for it." }, { key: "2", label: "When should it be used?", children: "Use it for optional details that do not need to stay visible." }]} />;
            case "Descriptions":
                return <Antd.Descriptions title="Project details" items={[{ key: "name", label: "Name", children: "Northstar" }, { key: "status", label: "Status", children: <Antd.Tag>Active</Antd.Tag> }, { key: "owner", label: "Owner", children: "Design team" }]} />;
            case "Empty":
                return <Antd.Empty description="No projects match these filters" />;
            case "Image":
                return <Antd.Image width={180} height={110} preview={false} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='110'%3E%3Crect width='180' height='110' fill='%23e5e5e5'/%3E%3Ctext x='90' y='60' text-anchor='middle' font-family='sans-serif' fill='%23595959'%3EImage preview%3C/text%3E%3C/svg%3E" alt="Neutral image preview example" />;
            case "List":
            case "Listy":
                return <Antd.List bordered dataSource={sampleRows} renderItem={(item) => <Antd.List.Item>{item.name}<Antd.Tag>{item.status}</Antd.Tag></Antd.List.Item>} />;
            case "Popover":
                return <Antd.Popover title="More details" content="Popover content stays close to its trigger."><Button>Show details</Button></Antd.Popover>;
            case "QRCode":
                return <Antd.QRCode value="https://ant.design" />;
            case "Segmented":
                return <Antd.Segmented options={["Day", "Week", "Month"]} defaultValue="Week" />;
            case "Statistic":
                return <Antd.Statistic title="Active projects" value={24} />;
            case "Table":
                return <Antd.Table size="small" pagination={false} dataSource={sampleRows} columns={[{ title: "Project", dataIndex: "name" }, { title: "Status", dataIndex: "status", render: (value) => <Antd.Tag>{value}</Antd.Tag> }, { title: "Seats", dataIndex: "seats" }]} />;
            case "Tag":
                return <Space wrap><Antd.Tag>Planning</Antd.Tag><Antd.Tag color="processing">In progress</Antd.Tag><Antd.Tag color="success">Complete</Antd.Tag></Space>;
            case "Timeline":
                return <Antd.Timeline items={[{ children: "Project created" }, { children: "Design reviewed" }, { children: "Ready to publish" }]} />;
            case "Tooltip":
                return <Antd.Tooltip title="A short hint shown on hover or focus"><Button>Hover or focus</Button></Antd.Tooltip>;
            case "Tour":
                return <Button onClick={() => setIsOpen(true)}>Start the guided tour</Button>;
            case "Tree":
                return <Antd.Tree treeData={sampleTree} defaultExpandAll />;
            case "Alert":
                return <Space direction="vertical" style={{ width: "100%" }}><Antd.Alert message="Changes saved" type="success" showIcon /><Antd.Alert message="Review required" description="Check the highlighted fields before continuing." type="warning" showIcon /></Space>;
            case "Drawer":
                return <><Button onClick={() => setIsOpen(true)}>Open details</Button><Antd.Drawer title="Project details" open={isOpen} onClose={() => setIsOpen(false)}><Typography.Paragraph>Supporting content appears in a dismissible side panel.</Typography.Paragraph></Antd.Drawer></>;
            case "Message":
                return <>{messageContextHolder}<Button onClick={() => messageApi.success("Changes saved")}>Show success message</Button></>;
            case "Modal":
                return <><Button type="primary" onClick={() => setIsOpen(true)}>Open confirmation</Button><Antd.Modal title="Publish changes?" open={isOpen} onCancel={() => setIsOpen(false)} onOk={() => setIsOpen(false)}>The current version will become available to your team.</Antd.Modal></>;
            case "Notification":
                return <>{notificationContextHolder}<Button onClick={() => notificationApi.info({ message: "Report ready", description: "Your report has finished generating." })}>Show notification</Button></>;
            case "Popconfirm":
                return <Antd.Popconfirm title="Remove this item?" description="This action cannot be undone." onConfirm={() => messageApi.success("Item removed")}><Button danger>Remove item</Button></Antd.Popconfirm>;
            case "Progress":
                return <Space direction="vertical" style={{ width: 240 }}><Antd.Progress percent={68} /><Antd.Progress type="circle" percent={75} /></Space>;
            case "Result":
                return <Antd.Result status="success" title="Changes saved" subTitle="The project settings are up to date." extra={<Button type="primary">Continue</Button>} />;
            case "Skeleton":
                return <Antd.Skeleton active />;
            case "Spin":
                return <Antd.Spin tip="Loading project data"><Card>Project details will appear here.</Card></Antd.Spin>;
            case "Watermark":
                return <Antd.Watermark content="ANT DESIGN"><Card>Content with a visible ownership mark.</Card></Antd.Watermark>;
            case "Affix":
                return <Antd.Affix offsetTop={16}><Button type="primary">Pinned action</Button></Antd.Affix>;
            case "App":
                return <Antd.App><Card>App provides contextual message, notification, and modal APIs.</Card></Antd.App>;
            case "ConfigProvider":
                return <Antd.ConfigProvider theme={{ token: { colorPrimary: "#595959" } }}><Button type="primary">Locally themed button</Button></Antd.ConfigProvider>;
            case "BorderBeam":
                return <Card>BorderBeam adds a decorative animated border around content.</Card>;
            case "Util":
                return <Card>Utility guidance for configuration, responsive behavior, and component integration.</Card>;
            default: {
                const Component = Antd[componentName];
                return Component ? <Component /> : <Typography.Text>{componentName}</Typography.Text>;
            }
        }
    };

    return <div className={styles.preview}>{renderPreview()}</div>;
};

export default ComponentPreview;
