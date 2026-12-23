import { Card, Rate, Table, Tag, Typography } from "antd";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency } from "../../utils/formatters";

export default function SuppliersPage() {
    const { suppliers, products } = useErpData();
    const rows = suppliers.map((supplier) => {
        const supplied = products.filter((product) => product.supplierId === supplier.id);
        return { ...supplier, productCount: supplied.length, stockValue: supplied.reduce((sum, product) => sum + product.price * product.stock, 0) };
    });
    return (
        <>
            <PageHeader title="Suppliers" description="Review supplier contacts, catalog coverage, and current inventory exposure." breadcrumb={[{ label: "Suppliers" }]} />
            <Card><Table rowKey="id" dataSource={rows} pagination={false} columns={[{ title: "Supplier", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name), render: (name, supplier) => <><Typography.Text strong>{name}</Typography.Text><br /><Typography.Link href={`mailto:${supplier.email}`}>{supplier.email}</Typography.Link></> }, { title: "Products", dataIndex: "productCount", align: "right", sorter: (a, b) => a.productCount - b.productCount }, { title: "Inventory value", dataIndex: "stockValue", align: "right", render: formatCurrency, sorter: (a, b) => a.stockValue - b.stockValue }, { title: "Supplier rating", dataIndex: "rating", render: (rating) => <Rate disabled allowHalf value={rating} /> }, { title: "Status", dataIndex: "status", render: (status) => <Tag color={status === "Active" ? "green" : "gold"}>{status}</Tag> }]} /></Card>
        </>
    );
}
