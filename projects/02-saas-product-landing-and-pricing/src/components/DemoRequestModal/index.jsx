import { App, Button, Form, Input, Modal, Select, Typography } from "antd";
import { useEffect } from "react";
import styles from "./styles.module.css";

const planOptions = [
    { label: "Starter", value: "Starter" },
    { label: "Team", value: "Team" },
    { label: "Business", value: "Business" },
];

const DemoRequestModal = ({ open, onClose, planName }) => {
    const [form] = Form.useForm();
    const { message } = App.useApp();

    useEffect(() => {
        if (open) {
            form.resetFields();
            if (planName) {
                form.setFieldValue("plan", planName);
            }
        }
    }, [form, open, planName]);

    const handleClose = () => {
        form.resetFields();
        onClose();
    };

    const handleSubmit = (values) => {
        message.success(`Thanks, ${values.name}. This demo form is ready for a backend connection.`);
        handleClose();
    };

    return (
        <Modal
            title="Request a walkthrough"
            open={open}
            onCancel={handleClose}
            footer={null}
            centered
            destroyOnHidden
        >
            <div className={styles.intro}>
                <Typography.Paragraph>
                    Share a few details and we will show how the sample workspace could fit your
                    team.
                </Typography.Paragraph>
                <Typography.Text type="secondary">
                    Demonstration only. This form does not send or store your information.
                </Typography.Text>
            </div>

            <Form
                form={form}
                layout="vertical"
                onFinish={handleSubmit}
                className={styles.form}
            >
                <Form.Item
                    label="Your name"
                    name="name"
                    rules={[
                        { required: true, message: "Enter your name." },
                        { max: 80, message: "Use 80 characters or fewer." },
                    ]}
                >
                    <Input autoComplete="name" placeholder="Ashish Ranjan" />
                </Form.Item>

                <Form.Item
                    label="Work email"
                    name="email"
                    rules={[
                        { required: true, message: "Enter your work email." },
                        { type: "email", message: "Enter a valid email address." },
                    ]}
                >
                    <Input autoComplete="email" type="email" placeholder="you@company.com" />
                </Form.Item>

                <Form.Item label="Plan you are interested in" name="plan">
                    <Select allowClear placeholder="Choose a plan" options={planOptions} />
                </Form.Item>

                <Button type="primary" htmlType="submit" block size="large">
                    Show confirmation
                </Button>
            </Form>
        </Modal>
    );
};

export default DemoRequestModal;
