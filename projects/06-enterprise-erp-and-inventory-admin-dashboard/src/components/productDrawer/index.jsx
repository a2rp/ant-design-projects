import { useEffect } from "react";
import { Button, Drawer, Form, Input, InputNumber, Select, Space } from "antd";
import { useErpData } from "../../context/ErpDataContext";

export default function ProductDrawer({ open, product, onClose }) {
    const [form] = Form.useForm();
    const { categories, suppliers, warehouses, addProduct, updateProduct } = useErpData();

    useEffect(() => {
        if (open) form.setFieldsValue(product || { stock: 0, reorderLevel: 10, price: 0 });
        else form.resetFields();
    }, [form, open, product]);

    const save = (values) => {
        const record = { ...values, sku: values.sku.trim().toUpperCase() };
        if (product) updateProduct(product.id, record);
        else addProduct({ ...record, id: `PRD-${String(Date.now()).slice(-6)}` });
        onClose();
    };

    return (
        <Drawer title={product ? `Edit ${product.id}` : "Add product"} open={open} onClose={onClose} width={460} destroyOnClose>
            <Form form={form} layout="vertical" onFinish={save} requiredMark="optional">
                <Form.Item name="name" label="Product name" rules={[{ required: true, message: "Enter a product name." }, { min: 3, message: "Use at least 3 characters." }]}><Input placeholder="Wireless barcode scanner" /></Form.Item>
                <Form.Item name="sku" label="SKU" rules={[{ required: true, message: "Enter a stock keeping unit." }]}><Input placeholder="SCN-2401" /></Form.Item>
                <Form.Item name="categoryId" label="Category" rules={[{ required: true }]}><Select options={categories.map((item) => ({ value: item.id, label: item.name }))} /></Form.Item>
                <Form.Item name="supplierId" label="Supplier" rules={[{ required: true }]}><Select options={suppliers.map((item) => ({ value: item.id, label: item.name }))} /></Form.Item>
                <Form.Item name="warehouseId" label="Warehouse" rules={[{ required: true }]}><Select options={warehouses.map((item) => ({ value: item.id, label: item.name }))} /></Form.Item>
                <Space align="start" style={{ width: "100%" }}>
                    <Form.Item name="price" label="Unit price" rules={[{ required: true }]}><InputNumber min={0} precision={2} prefix="$" style={{ width: 180 }} /></Form.Item>
                    <Form.Item name="stock" label="On-hand units" rules={[{ required: true }]}><InputNumber min={0} precision={0} style={{ width: 180 }} /></Form.Item>
                </Space>
                <Form.Item name="reorderLevel" label="Reorder when stock reaches" rules={[{ required: true }]}><InputNumber min={0} precision={0} style={{ width: "100%" }} /></Form.Item>
                <Space><Button onClick={onClose}>Cancel</Button><Button type="primary" htmlType="submit">{product ? "Save changes" : "Create product"}</Button></Space>
            </Form>
        </Drawer>
    );
}
