import { useEffect } from "react";
import dayjs from "dayjs";
import { Button, DatePicker, Drawer, Form, Input, InputNumber, Select, Space } from "antd";

import { sampleAccounts } from "../../data/financeData";
import styles from "./styles.module.css";

const TransactionDrawer = ({ open, transaction, categories, onClose, onSave }) => {
    const [form] = Form.useForm();

    useEffect(() => {
        if (!open) return;
        form.setFieldsValue(transaction ? {
            ...transaction,
            date: dayjs(transaction.date),
        } : {
            type: "expense",
            date: dayjs(),
            account: sampleAccounts[0],
        });
    }, [form, open, transaction]);

    const handleClose = () => {
        form.resetFields();
        onClose();
    };

    const handleFinish = (values) => {
        onSave({
            ...values,
            date: values.date.format("YYYY-MM-DD"),
            amount: Number(values.amount),
        });
        form.resetFields();
    };

    return (
        <Drawer
            title={transaction ? "Edit transaction" : "Add transaction"}
            open={open}
            onClose={handleClose}
            width="min(440px, 100vw)"
            destroyOnHidden
            footer={
                <Space className={styles.footer}>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button type="primary" onClick={() => form.submit()}>{transaction ? "Save changes" : "Add transaction"}</Button>
                </Space>
            }
        >
            <Form form={form} layout="vertical" onFinish={handleFinish} requiredMark="optional">
                <Form.Item name="description" label="Description" rules={[{ required: true, whitespace: true, message: "Enter a short description." }, { max: 80, message: "Use 80 characters or fewer." }]}>
                    <Input maxLength={80} placeholder="For example, grocery shopping" />
                </Form.Item>
                <Form.Item name="type" label="Transaction type" rules={[{ required: true }]}>
                    <Select options={[{ value: "expense", label: "Expense" }, { value: "income", label: "Income" }]} />
                </Form.Item>
                <Form.Item name="amount" label="Amount" rules={[{ required: true, message: "Enter an amount." }, { type: "number", min: 0.01, message: "Amount must be greater than zero." }]}>
                    <InputNumber min={0.01} precision={2} step={1} prefix="$" className={styles.fullWidth} placeholder="0.00" />
                </Form.Item>
                <Form.Item name="date" label="Date" rules={[{ required: true, message: "Choose a date." }]}>
                    <DatePicker className={styles.fullWidth} />
                </Form.Item>
                <Form.Item name="categoryId" label="Category" rules={[{ required: true, message: "Choose a category." }]}>
                    <Select showSearch optionFilterProp="label" options={categories.map(({ id, label }) => ({ value: id, label }))} placeholder="Choose a category" />
                </Form.Item>
                <Form.Item name="account" label="Sample account" rules={[{ required: true, message: "Choose an account." }]}>
                    <Select options={sampleAccounts.map((account) => ({ value: account, label: account }))} />
                </Form.Item>
            </Form>
        </Drawer>
    );
};

export default TransactionDrawer;
