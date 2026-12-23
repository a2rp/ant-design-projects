import { Card, Progress, Table, Tag, Typography } from "antd";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency, formatNumber } from "../../utils/formatters";

export default function WarehousesPage() {
    const { warehouses, products } = useErpData();
    const rows = warehouses.map((warehouse) => {
        const items = products.filter((product) => product.warehouseId === warehouse.id);
        const units = items.reduce((sum, product) => sum + product.stock, 0);
        return { ...warehouse, items: items.length, units, inventoryValue: items.reduce((sum, product) => sum + product.stock * product.price, 0), utilization: Math.min(100, Math.round((units / warehouse.capacity) * 100)) };
    });

    return (
        <>
            <PageHeader title="Warehouses" description="Compare locations, inventory allocation, and estimated capacity utilization." breadcrumb={[{ label: "Inventory", to: "/inventory/products" }, { label: "Warehouses" }]} />
            <Card><Table rowKey="id" dataSource={rows} pagination={false} columns={[{ title: "Warehouse", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name), render: (name, item) => <><Typography.Text strong>{name}</Typography.Text><br /><Typography.Text type="secondary">{item.city}</Typography.Text></> }, { title: "Product lines", dataIndex: "items", align: "right" }, { title: "Units on hand", dataIndex: "units", align: "right", render: formatNumber }, { title: "Capacity", dataIndex: "capacity", align: "right", render: formatNumber }, { title: "Utilization", dataIndex: "utilization", render: (percent) => <Progress percent={percent} size="small" status={percent > 85 ? "exception" : "active"} /> }, { title: "Inventory value", dataIndex: "inventoryValue", align: "right", render: formatCurrency }, { title: "Capacity status", dataIndex: "utilization", render: (percent) => <Tag color={percent > 85 ? "gold" : "green"}>{percent > 85 ? "Near capacity" : "Available"}</Tag> }]} /></Card>
        </>
    );
}
