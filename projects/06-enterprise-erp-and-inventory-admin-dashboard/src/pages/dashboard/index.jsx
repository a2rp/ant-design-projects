import { Alert, Card, Col, Progress, Row, Statistic, Table, Tag, Typography } from "antd";
import { ArrowDownOutlined, ArrowUpOutlined, InboxOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import { Column, Pie } from "@ant-design/charts";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency, formatDate, getCategoryName } from "../../utils/formatters";
import { getInventoryMetrics, getOrderMetrics } from "../../utils/metrics";

const statusColor = { Pending: "gold", Processing: "blue", Shipped: "cyan", Delivered: "green", Cancelled: "red" };

export default function DashboardPage() {
    const { products, orders, categories } = useErpData();
    const inventory = getInventoryMetrics(products);
    const orderMetrics = getOrderMetrics(orders);
    const recentOrders = [...orders].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const needsAttention = products.filter((product) => product.stock <= product.reorderLevel);
    const orderStatusData = ["Pending", "Processing", "Shipped", "Delivered", "Cancelled"].map((status) => ({ status, count: orders.filter((order) => order.status === status).length }));
    const categoryValueData = categories.map((category) => ({ category: category.name, value: products.filter((product) => product.categoryId === category.id).reduce((sum, product) => sum + product.price * product.stock, 0) })).filter((item) => item.value > 0);

    return (
        <>
            <PageHeader title="Operations overview" description="A live snapshot of inventory health, orders, and fulfillment activity." />
            {needsAttention.length > 0 && (
                <Alert showIcon type="warning" className="dashboard-alert" message={`${needsAttention.length} products need attention`} description="Review low-stock and unavailable items before the next replenishment cycle." action={<NavLink to="/inventory/products">Review inventory</NavLink>} />
            )}
            <Row gutter={[16, 16]} className="dashboard-stats">
                <Col xs={24} sm={12} xl={6}><Card><Statistic title="Revenue in orders" value={orderMetrics.revenue} formatter={(value) => formatCurrency(value)} prefix={<ArrowUpOutlined />} valueStyle={{ color: "#16865a" }} /><Typography.Text type="secondary">All non-cancelled orders</Typography.Text></Card></Col>
                <Col xs={24} sm={12} xl={6}><Card><Statistic title="Open orders" value={orderMetrics.pendingCount} prefix={<ShoppingCartOutlined />} /><Typography.Text type="secondary">Pending or processing</Typography.Text></Card></Col>
                <Col xs={24} sm={12} xl={6}><Card><Statistic title="Inventory value" value={inventory.inventoryValue} formatter={(value) => formatCurrency(value)} prefix={<InboxOutlined />} /><Typography.Text type="secondary">Based on current stock</Typography.Text></Card></Col>
                <Col xs={24} sm={12} xl={6}><Card><Statistic title="Low or out of stock" value={inventory.lowStockCount + inventory.outOfStockCount} prefix={<ArrowDownOutlined />} valueStyle={{ color: "#cf4b43" }} /><Progress percent={products.length ? Math.round((inventory.totalUnits / (products.length * 100)) * 100) : 0} showInfo={false} size="small" /></Card></Col>
            </Row>
            <Row gutter={[16, 16]}>
                <Col xs={24} xl={16}>
                    <Card title="Recent orders" extra={<NavLink to="/orders">View all</NavLink>}>
                        <Table rowKey="id" size="middle" pagination={false} dataSource={recentOrders} columns={[
                            { title: "Order", dataIndex: "id", render: (id) => <NavLink to={`/orders/${id}`}>{id}</NavLink> },
                            { title: "Customer", dataIndex: "customer" },
                            { title: "Date", dataIndex: "date", render: formatDate },
                            { title: "Total", dataIndex: "total", render: formatCurrency },
                            { title: "Status", dataIndex: "status", render: (status) => <Tag color={statusColor[status]}>{status}</Tag> },
                        ]} />
                    </Card>
                </Col>
                <Col xs={24} xl={8}>
                    <Card title="Inventory health" extra={<NavLink to="/inventory/products">Manage</NavLink>}>
                        <div className="health-row"><span>Healthy stock</span><strong>{products.filter((product) => product.stock > product.reorderLevel).length}</strong></div>
                        <Progress percent={products.length ? Math.round((products.filter((product) => product.stock > product.reorderLevel).length / products.length) * 100) : 0} status="active" />
                        <div className="health-row"><span>Low stock</span><Tag color="gold">{inventory.lowStockCount}</Tag></div>
                        <div className="health-row"><span>Out of stock</span><Tag color="red">{inventory.outOfStockCount}</Tag></div>
                    </Card>
                </Col>
            </Row>
            <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} xl={12}>
                    <Card title="Orders by status" extra={<Typography.Text type="secondary">Current demo records</Typography.Text>}>
                        <Column data={orderStatusData} xField="status" yField="count" height={260} color="#1677ff" label={{ position: "top" }} xAxis={{ label: { autoRotate: false } }} />
                    </Card>
                </Col>
                <Col xs={24} xl={12}>
                    <Card title="Inventory value by category" extra={<Typography.Text type="secondary">Current on-hand value</Typography.Text>}>
                        <Pie data={categoryValueData} angleField="value" colorField="category" height={260} innerRadius={0.62} label={{ text: "category", position: "spider" }} legend={{ color: { position: "bottom" } }} tooltip={{ items: [{ field: "value", valueFormatter: (value) => formatCurrency(value) }] }} />
                    </Card>
                </Col>
            </Row>
        </>
    );
}
