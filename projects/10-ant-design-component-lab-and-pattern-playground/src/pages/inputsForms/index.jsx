import { useState } from "react";
import {
    App,
    Cascader,
    Card,
    Checkbox,
    ColorPicker,
    DatePicker,
    Form,
    Input,
    InputNumber,
    Radio,
    Rate,
    Select,
    Slider,
    Space,
    Switch,
    Typography,
    Upload,
} from "antd";
import { InboxOutlined } from "@ant-design/icons";
import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const regions = [
    { value: "india", label: "India", children: [{ value: "delhi", label: "Delhi" }, { value: "mumbai", label: "Mumbai" }] },
    { value: "usa", label: "United States", children: [{ value: "new-york", label: "New York" }, { value: "austin", label: "Austin" }] },
];

const InputsForms = () => (
    <InputsFormsContent />
);

const InputsFormsContent = () => {
    const { message } = App.useApp();
    const [form] = Form.useForm();
    const [rating, setRating] = useState(4);
    const [slider, setSlider] = useState(60);
    const [enabled, setEnabled] = useState(true);

    const submit = async () => {
        try {
            const values = await form.validateFields();
            message.success(`Validated ${values.name}'s form successfully.`);
        } catch {
            message.error("Complete the required fields first.");
        }
    };

    return (
        <PageShell eyebrow="COMPONENT CATEGORY" title="Inputs & Forms" description="Build clear, validated data entry flows with Ant Design controls.">
            <div className={styles.grid}>
                <Card title="Validated profile form" extra={<Typography.Text type="secondary">Form</Typography.Text>} className={styles.wide}>
                    <Form form={form} layout="vertical" initialValues={{ plan: "team", notifications: true }}>
                        <Space wrap align="start" style={{ width: "100%" }}>
                            <Form.Item name="name" label="Full name" rules={[{ required: true, message: "Enter a name" }]}>
                                <Input placeholder="Ashish Ranjan" />
                            </Form.Item>
                            <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Enter a valid email" }]}>
                                <Input placeholder="name@example.com" />
                            </Form.Item>
                            <Form.Item name="seats" label="Seats" rules={[{ required: true }]}>
                                <InputNumber min={1} max={100} />
                            </Form.Item>
                            <Form.Item name="plan" label="Plan">
                                <Select options={[{ value: "starter", label: "Starter" }, { value: "team", label: "Team" }, { value: "enterprise", label: "Enterprise" }]} style={{ minWidth: 150 }} />
                            </Form.Item>
                        </Space>
                        <Space wrap>
                            <Form.Item name="region" label="Region"><Cascader options={regions} placeholder="Select region" /></Form.Item>
                            <Form.Item name="date" label="Start date"><DatePicker /></Form.Item>
                        </Space>
                        <Form.Item name="notifications" valuePropName="checked"><Checkbox>Receive product notifications</Checkbox></Form.Item>
                        <Space><button type="button" className="ant-btn ant-btn-primary" onClick={submit}>Validate form</button><button type="button" className="ant-btn" onClick={() => form.resetFields()}>Reset</button></Space>
                    </Form>
                </Card>

                <Card title="Controls" extra={<Typography.Text type="secondary">Stateful</Typography.Text>}>
                    <Space direction="vertical" style={{ width: "100%" }}>
                        <Radio.Group options={[{ label: "Monthly", value: "monthly" }, { label: "Yearly", value: "yearly" }]} defaultValue="monthly" />
                        <Switch checked={enabled} onChange={setEnabled} checkedChildren="Enabled" unCheckedChildren="Paused" />
                        <Typography.Text>Priority</Typography.Text><Rate value={rating} onChange={setRating} />
                        <Typography.Text>Completion: {slider}%</Typography.Text><Slider value={slider} onChange={setSlider} />
                    </Space>
                </Card>

                <Card title="Upload and color" extra={<Typography.Text type="secondary">Files</Typography.Text>}>
                    <Space direction="vertical" style={{ width: "100%" }}>
                        <Upload.Dragger beforeUpload={() => false} maxCount={1}>
                            <p className="ant-upload-drag-icon"><InboxOutlined /></p>
                            <p className="ant-upload-text">Drop a file or click to upload</p>
                            <p className="ant-upload-hint">Frontend only: the file stays in the browser.</p>
                        </Upload.Dragger>
                        <ColorPicker showText defaultValue="#1677ff" />
                    </Space>
                </Card>

                <Card title="Input states" className={styles.wide}>
                    <div className={styles.preview}>
                        <Space wrap><Input allowClear placeholder="Search with clear" /><Input.Password placeholder="Password" /><Input.TextArea autoSize={{ minRows: 2, maxRows: 4 }} placeholder="Write a description" /></Space>
                    </div>
                </Card>
            </div>
        </PageShell>
    );
};

export default InputsForms;
