import { useState } from "react";
import { Button, Card, Form, Input, Modal, Table, Typography } from "antd";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency } from "../../utils/formatters";

const slug = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function CategoriesPage() {
    const { categories, products, addCategory } = useErpData();
    const [open, setOpen] = useState(false);
    const [form] = Form.useForm();
    const rows = categories.map((category) => {
        const items = products.filter((product) => product.categoryId === category.id);
        return { ...category, productCount: items.length, stockUnits: items.reduce((sum, product) => sum + product.stock, 0), inventoryValue: items.reduce((sum, product) => sum + product.stock * product.price, 0) };
    });
    const save = ({ name, description }) => {
        addCategory({ id: `cat-${slug(name)}-${Date.now().toString().slice(-4)}`, name: name.trim(), description: description.trim() });
        form.resetFields();
        setOpen(false);
    };

    return (
        <>
            <PageHeader title="Categories" description="Organize products into clear groups and track the value held in each category." breadcrumb={[{ label: "Inventory", to: "/inventory/products" }, { label: "Categories" }]} extra={<Button type="primary" onClick={() => setOpen(true)}>Add category</Button>} />
            <Card><Table rowKey="id" dataSource={rows} pagination={false} columns={[{ title: "Category", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name), render: (name, record) => <><Typography.Text strong>{name}</Typography.Text><br /><Typography.Text type="secondary">{record.description}</Typography.Text></> }, { title: "Products", dataIndex: "productCount", sorter: (a, b) => a.productCount - b.productCount }, { title: "Units in stock", dataIndex: "stockUnits", sorter: (a, b) => a.stockUnits - b.stockUnits }, { title: "Inventory value", dataIndex: "inventoryValue", align: "right", sorter: (a, b) => a.inventoryValue - b.inventoryValue, render: formatCurrency }]} /></Card>
            <Modal title="Create category" open={open} onCancel={() => setOpen(false)} onOk={() => form.submit()} okText="Create category" destroyOnClose>
                <Form form={form} layout="vertical" onFinish={save}><Form.Item name="name" label="Category name" rules={[{ required: true, message: "Enter a name." }, { validator: (_, value) => !value || categories.some((item) => item.name.toLowerCase() === value.trim().toLowerCase()) ? Promise.reject(new Error("That category already exists.")) : Promise.resolve() }]}><Input maxLength={50} /></Form.Item><Form.Item name="description" label="Description" rules={[{ required: true, message: "Add a short description." }]}><Input.TextArea rows={3} maxLength={140} showCount /></Form.Item></Form>
            </Modal>
        </>
    );
}
