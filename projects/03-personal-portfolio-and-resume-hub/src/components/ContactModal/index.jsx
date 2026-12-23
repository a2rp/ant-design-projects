import { MailOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Typography } from "antd";
import { profile } from "../../data/portfolioData.js";
import styles from "./styles.module.css";

const ContactModal = ({ open, onCancel }) => {
    const [form] = Form.useForm();

    const openEmailDraft = ({ name, email, message }) => {
        const subject = encodeURIComponent(`Portfolio message from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
        onCancel();
        form.resetFields();
    };

    return (
        <Modal
            title="Send a message"
            open={open}
            onCancel={onCancel}
            footer={null}
            centered
            destroyOnHidden
            className={styles.modal}
        >
            <Typography.Paragraph className={styles.note}>
                Add a few details and your email app will open with a message draft addressed to {profile.email}.
            </Typography.Paragraph>
            <Form form={form} layout="vertical" onFinish={openEmailDraft} requiredMark="optional">
                <Form.Item
                    label="Your name"
                    name="name"
                    rules={[{ required: true, message: "Please enter your name." }, { max: 80, message: "Use 80 characters or fewer." }]}
                >
                    <Input autoComplete="name" placeholder="Jane Smith" />
                </Form.Item>
                <Form.Item
                    label="Your email"
                    name="email"
                    rules={[{ required: true, message: "Please enter your email address." }, { type: "email", message: "Enter a valid email address." }]}
                >
                    <Input autoComplete="email" type="email" placeholder="jane@example.com" />
                </Form.Item>
                <Form.Item
                    label="Message"
                    name="message"
                    rules={[{ required: true, message: "Please add a short message." }, { min: 10, message: "Write at least 10 characters." }]}
                >
                    <Input.TextArea rows={5} maxLength={2000} showCount placeholder="Tell me a little about your message…" />
                </Form.Item>
                <Typography.Paragraph className={styles.privacy}>
                    This page does not send or store form submissions.
                </Typography.Paragraph>
                <Button type="primary" htmlType="submit" icon={<MailOutlined />} block>
                    Open email draft
                </Button>
            </Form>
        </Modal>
    );
};

export default ContactModal;
