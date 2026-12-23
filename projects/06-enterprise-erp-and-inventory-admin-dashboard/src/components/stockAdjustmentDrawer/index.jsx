import { useEffect } from "react";
import { Button, Drawer, Form, Input, InputNumber, Select, Space } from "antd";
import { useErpData } from "../../context/ErpDataContext";

export default function StockAdjustmentDrawer({ open, productIds, onClose }) {
    const [form] = Form.useForm();
    const { products, adjustStock } = useErpData();

    useEffect(() => {
        if (open) form.setFieldsValue({ productIds, direction: "receive", quantity: 1 });
        else form.resetFields();
    }, [form, open, productIds]);

    const save = ({ productIds: ids, direction, quantity }) => {
        const amount = direction === "receive" ? quantity : -quantity;
        ids.forEach((id) => adjustStock(id, amount));
        onClose();
    };

    return (
        <Drawer title="Adjust stock" open={open} onClose={onClose} width={420} destroyOnClose>
            <Form form={form} layout="vertical" onFinish={save}>
                <Form.Item name="productIds" label="Products" rules={[{ required: true, message: "Choose at least one product." }]}><Select mode="multiple" options={products.map((product) => ({ value: product.id, label: `${product.name} (${product.stock} on hand)` }))} /></Form.Item>
                <Form.Item name="direction" label="Adjustment" rules={[{ required: true }]}><Select options={[{ value: "receive", label: "Receive stock" }, { value: "remove", label: "Remove stock" }]} /></Form.Item>
                <Form.Item name="quantity" label="Units per product" rules={[{ required: true, message: "Enter a quantity." }]}><InputNumber min={1} precision={0} style={{ width: "100%" }} /></Form.Item>
                <Form.Item name="reason" label="Reason" rules={[{ required: true, message: "Add a reason for the audit trail." }]}><Input.TextArea rows={3} placeholder="Delivery received, damaged stock, cycle count..." /></Form.Item>
                <Space><Button onClick={onClose}>Cancel</Button><Button type="primary" htmlType="submit">Apply adjustment</Button></Space>
            </Form>
        </Drawer>
    );
}
