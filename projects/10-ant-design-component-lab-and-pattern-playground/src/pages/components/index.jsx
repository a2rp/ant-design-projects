import { useState } from "react";
import {
    Alert,
    App,
    Avatar,
    Badge,
    Button,
    Card,
    Checkbox,
    DatePicker,
    Descriptions,
    Dropdown,
    Empty,
    Form,
    Input,
    InputNumber,
    Pagination,
    Progress,
    Radio,
    Rate,
    Select,
    Slider,
    Space,
    Statistic,
    Switch,
    Table,
    Tabs,
    Tag,
    Timeline,
    Tooltip,
    Typography,
} from "antd";
import {
    BellOutlined,
    CheckCircleOutlined,
    DownOutlined,
    PlusOutlined,
} from "@ant-design/icons";

import PageShell from "../../components/pageShell";

import styles from "./styles.module.css";

const data = [
    { key: "1", name: "Button", category: "Actions", status: "Ready" },
    { key: "2", name: "ColorPicker", category: "Forms", status: "Ready" },
    { key: "3", name: "ConfigProvider", category: "Theming", status: "Active" },
];

const columns = [
    { title: "Component", dataIndex: "name", key: "name" },
    { title: "Category", dataIndex: "category", key: "category" },
    {
        title: "Status",
        dataIndex: "status",
        key: "status",
        render: (status) => (
            <Tag color={status === "Active" ? "blue" : "green"}>{status}</Tag>
        ),
    },
];

const Components = () => {
    const { message, modal, notification } = App.useApp();
    const [sliderValue, setSliderValue] = useState(62);
    const [checked, setChecked] = useState(true);

    const actionPanel = (
        <div className={styles.panelGrid}>
            <Card title="Buttons and actions" className={styles.card}>
                <Space wrap>
                    <Button type="primary" icon={<PlusOutlined />}>
                        Primary
                    </Button>
                    <Button>Default</Button>
                    <Button type="dashed">Dashed</Button>
                    <Button type="text">Text</Button>
                    <Button type="link">Link style</Button>
                    <Button danger>Danger</Button>
                    <Dropdown
                        menu={{
                            items: [
                                { key: "edit", label: "Edit theme" },
                                { key: "duplicate", label: "Duplicate preset" },
                            ],
                        }}
                    >
                        <Button>
                            More actions <DownOutlined />
                        </Button>
                    </Dropdown>
                </Space>
            </Card>

            <Card title="Status and labels" className={styles.card}>
                <Space wrap size={[12, 16]}>
                    <Badge count={4}>
                        <Avatar shape="square">DS</Avatar>
                    </Badge>
                    <Badge status="success" text="Published" />
                    <Badge status="processing" text="Building" />
                    <Tag color="blue">Brand</Tag>
                    <Tag color="success">Accessible</Tag>
                    <Tag closable onClose={(event) => event.preventDefault()}>
                        Removable
                    </Tag>
                </Space>
            </Card>
        </div>
    );

    const formPanel = (
        <div className={styles.panelGrid}>
            <Card title="Form controls" className={styles.card}>
                <Form layout="vertical">
                    <Form.Item label="Text input">
                        <Input placeholder="Enter a value" />
                    </Form.Item>
                    <Form.Item label="Choose a component">
                        <Select
                            defaultValue="button"
                            options={[
                                { label: "Button", value: "button" },
                                { label: "Card", value: "card" },
                                { label: "Table", value: "table" },
                            ]}
                        />
                    </Form.Item>
                    <Form.Item label="Date and numeric input">
                        <Space wrap>
                            <DatePicker />
                            <InputNumber min={0} max={100} defaultValue={24} />
                        </Space>
                    </Form.Item>
                    <Form.Item label="Selection">
                        <Space direction="vertical">
                            <Checkbox defaultChecked>Include in preset</Checkbox>
                            <Radio.Group defaultValue="seed">
                                <Radio value="seed">Seed</Radio>
                                <Radio value="component">Component</Radio>
                            </Radio.Group>
                        </Space>
                    </Form.Item>
                    <Form.Item label="Enable live preview">
                        <Switch
                            checked={checked}
                            onChange={setChecked}
                            aria-label="Enable live preview"
                        />
                    </Form.Item>
                    <Form.Item label={`Progress sample: ${sliderValue}%`}>
                        <Slider value={sliderValue} onChange={setSliderValue} />
                    </Form.Item>
                    <Form.Item label="Rate this configuration">
                        <Rate defaultValue={4} />
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );

    const feedbackPanel = (
        <div className={styles.panelGrid}>
            <Card title="Inline feedback" className={styles.card}>
                <Space direction="vertical" className={styles.fullWidth}>
                    <Alert
                        showIcon
                        type="success"
                        message="Preset saved"
                        description="The active theme is ready to share with your team."
                    />
                    <Alert
                        showIcon
                        type="warning"
                        message="Review contrast before publishing"
                    />
                    <Progress percent={sliderValue} status="active" />
                    <Tooltip title="Token value copied">
                        <Button icon={<CheckCircleOutlined />}>
                            Hover for a tooltip
                        </Button>
                    </Tooltip>
                </Space>
            </Card>

            <Card title="Overlay feedback" className={styles.card}>
                <Typography.Paragraph type="secondary">
                    These controls use Ant Design&apos;s themed application APIs.
                </Typography.Paragraph>
                <Space wrap>
                    <Button
                        onClick={() => message.success("Theme saved locally.")}
                    >
                        Show message
                    </Button>
                    <Button
                        icon={<BellOutlined />}
                        onClick={() =>
                            notification.info({
                                message: "Preview updated",
                                description:
                                    "The active design tokens changed in real time.",
                            })
                        }
                    >
                        Show notification
                    </Button>
                    <Button
                        onClick={() =>
                            modal.confirm({
                                title: "Reset this preview?",
                                content:
                                    "This sample modal inherits the active theme.",
                                okText: "Got it",
                                cancelButtonProps: { style: { display: "none" } },
                            })
                        }
                    >
                        Open modal
                    </Button>
                </Space>
            </Card>
        </div>
    );

    const dataPanel = (
        <div className={styles.panelGrid}>
            <Card title="Data display" className={styles.card}>
                <Table
                    size="small"
                    columns={columns}
                    dataSource={data}
                    pagination={false}
                    scroll={{ x: 420 }}
                />
                <Pagination
                    className={styles.pagination}
                    defaultCurrent={1}
                    total={30}
                    showSizeChanger
                />
            </Card>

            <Card title="Summary components" className={styles.card}>
                <div className={styles.stats}>
                    <Statistic title="Tokens" value={128} />
                    <Statistic title="Components" value={42} suffix="+" />
                </div>
                <Descriptions
                    size="small"
                    column={1}
                    items={[
                        { key: "mode", label: "Algorithm", children: "Default" },
                        { key: "density", label: "Density", children: "Comfortable" },
                    ]}
                />
                <Timeline
                    className={styles.timeline}
                    items={[
                        { children: "Seed tokens updated" },
                        { children: "Components refreshed" },
                    ]}
                />
                <Empty
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                    description="Empty state example"
                />
            </Card>
        </div>
    );

    return (
        <PageShell
            eyebrow="INTERACTIVE PREVIEWS"
            title="Component Gallery"
            description="Explore common Ant Design controls and feedback patterns under the active brand tokens and theme algorithm."
        >
            <Tabs
                defaultActiveKey="actions"
                items={[
                    { key: "actions", label: "Actions", children: actionPanel },
                    { key: "forms", label: "Forms", children: formPanel },
                    { key: "feedback", label: "Feedback", children: feedbackPanel },
                    { key: "data", label: "Data display", children: dataPanel },
                ]}
            />
        </PageShell>
    );
};

export default Components;
