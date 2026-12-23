import { useMemo, useState } from "react";
import { Button, Card, DatePicker, Input, Space, Table, Tag } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import dayjs from "dayjs";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency, formatDate } from "../../utils/formatters";

const statuses = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"];
const color = { Pending: "gold", Processing: "blue", Shipped: "cyan", Delivered: "green", Cancelled: "red" };

export default function OrdersPage() {
    const { orders } = useErpData();
    const [search, setSearch] = useState("");
    const [range, setRange] = useState(null);
    const rows = useMemo(() => orders.filter((order) => {
        const match = `${order.id} ${order.customer}`.toLowerCase().includes(search.toLowerCase());
        const date = dayjs(order.date);
        return match && (!range || (date.isAfter(range[0].startOf("day")) && date.isBefore(range[1].endOf("day"))));
    }), [orders, range, search]);

    return (
        <>
            <PageHeader title="Orders" description="Track customer orders from review through fulfillment and delivery." breadcrumb={[{ label: "Orders" }]} extra={<Button type="primary" disabled>Create order</Button>} />
            <Card>
                <Space wrap style={{ width: "100%", marginBottom: 18 }}>
                    <Input allowClear prefix={<SearchOutlined />} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search order or customer" style={{ width: 260 }} />
                    <DatePicker.RangePicker value={range} onChange={setRange} />
                    {(search || range) && <Button onClick={() => { setSearch(""); setRange(null); }}>Clear filters</Button>}
                </Space>
                <Table rowKey="id" dataSource={rows} scroll={{ x: 760 }} columns={[{ title: "Order", dataIndex: "id", fixed: "left", render: (id) => <NavLink to={`/orders/${id}`}><strong>{id}</strong></NavLink>, sorter: (a, b) => a.id.localeCompare(b.id) }, { title: "Customer", dataIndex: "customer", sorter: (a, b) => a.customer.localeCompare(b.customer) }, { title: "Order date", dataIndex: "date", render: formatDate, sorter: (a, b) => a.date.localeCompare(b.date) }, { title: "Items", render: (_, order) => order.items.reduce((sum, item) => sum + item.quantity, 0), align: "right" }, { title: "Order total", dataIndex: "total", render: formatCurrency, align: "right", sorter: (a, b) => a.total - b.total }, { title: "Status", dataIndex: "status", filters: statuses.map((status) => ({ text: status, value: status })), onFilter: (value, order) => order.status === value, render: (status) => <Tag color={color[status]}>{status}</Tag> }, { title: "Action", key: "action", fixed: "right", render: (_, order) => <NavLink to={`/orders/${order.id}`}>Open order</NavLink> }]} pagination={{ pageSize: 8, showSizeChanger: true, showTotal: (total) => `${total} orders` }} />
            </Card>
        </>
    );
}
