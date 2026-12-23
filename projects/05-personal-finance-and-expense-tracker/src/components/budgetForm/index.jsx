import { useEffect } from "react";
import { Button, Drawer, Form, InputNumber, Space, Typography } from "antd";
import styles from "./styles.module.css";

const BudgetForm = ({ open, budget, category, onClose, onSave }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (open) form.setFieldsValue({ monthlyLimit: budget?.monthlyLimit });
    }, [budget, form, open]);

    const handleClose = () => {
        form.resetFields();
        onClose();
    };

    return (
        <Drawer
            title="Adjust monthly budget"
            open={open}
            onClose={handleClose}
            width="min(400px, 100vw)"
            destroyOnHidden
            footer={<Space className={styles.footer}><Button onClick={handleClose}>Cancel</Button><Button type="primary" onClick={() => form.submit()}>Save limit</Button></Space>}
        >
            <Typography.Paragraph type="secondary">Set the sample spending limit for {category?.label ?? "this category"}.</Typography.Paragraph>
            <Form form={form} layout="vertical" onFinish={(values) => { onSave(values.monthlyLimit); form.resetFields(); }}>
                <Form.Item name="monthlyLimit" label="Monthly limit" rules={[{ required: true, message: "Enter a monthly limit." }, { type: "number", min: 1, message: "The limit must be at least $1." }]}>
                    <InputNumber min={1} precision={2} step={25} prefix="$" className={styles.fullWidth} />
                </Form.Item>
            </Form>
        </Drawer>
    );
};

export default BudgetForm;
