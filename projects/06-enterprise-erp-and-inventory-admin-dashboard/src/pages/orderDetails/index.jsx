import { useParams, NavLink } from "react-router-dom";
import { Alert, Button, Card, Col, Descriptions, Result, Row, Select, Space, Steps, Table, Tag, message } from "antd";
import { useErpData } from "../../context/ErpDataContext";
import PageHeader from "../../components/pageHeader";
import { formatCurrency, formatDate, getProductName } from "../../utils/formatters";

const stages = ["Pending", "Processing", "Shipped", "Delivered"];
const colors = { Pending: "gold", Processing: "blue", Shipped: "cyan", Delivered: "green", Cancelled: "red" };

export default function OrderDetailsPage() {
    const { orderId } = useParams();
    const { orders, products, updateOrder } = useErpData();
    const [messageApi, contextHolder] = message.useMessage();
    const order = orders.find((item) => item.id === orderId);
    if (!order) return <Result status="404" title="Order not found" extra={<Button type="primary"><NavLink to="/orders">Back to orders</NavLink></Button>} />;
    const updateStatus = (status) => {
        updateOrder(order.id, { status });
        messageApi.success(`Order marked ${status.toLowerCase()}.`);
    };
    const currentStep = stages.indexOf(order.status);

    return (
        <>
            {contextHolder}
            <PageHeader title={order.id} description={`Placed by ${order.customer} on ${formatDate(order.date)}.`} breadcrumb={[{ label: "Orders", to: "/orders" }, { label: order.id }]} extra={<Space><Select aria-label="Update order status" value={order.status} onChange={updateStatus} style={{ width: 150 }} options={[...stages, "Cancelled"].map((status) => ({ value: status, label: status }))} /></Space>} />
            {order.status === "Cancelled" ? <Alert type="error" showIcon message="This order has been cancelled." /> : <Card style={{ marginBottom: 16 }}><Steps current={currentStep} items={stages.map((title) => ({ title }))} /></Card>}
            <Row gutter={[16, 16]}>
                <Col xs={24} xl={16}><Card title="Items in this order"><Table rowKey="productId" dataSource={order.items} pagination={false} columns={[{ title: "Product", dataIndex: "productId", render: (id) => <NavLink to={`/inventory/products/${id}`}>{getProductName(products, id)}</NavLink> }, { title: "Quantity", dataIndex: "quantity", align: "right" }, { title: "Unit price", align: "right", render: (_, item) => formatCurrency(products.find((product) => product.id === item.productId)?.price || 0) }, { title: "Line total", align: "right", render: (_, item) => formatCurrency((products.find((product) => product.id === item.productId)?.price || 0) * item.quantity) }]} summary={() => <Table.Summary.Row><Table.Summary.Cell index={0} colSpan={3}><strong>Order total</strong></Table.Summary.Cell><Table.Summary.Cell index={3} align="right"><strong>{formatCurrency(order.total)}</strong></Table.Summary.Cell></Table.Summary.Row>} /></Card></Col>
                <Col xs={24} xl={8}><Card title="Order information"><Descriptions column={1} size="small"><Descriptions.Item label="Customer">{order.customer}</Descriptions.Item><Descriptions.Item label="Order date">{formatDate(order.date)}</Descriptions.Item><Descriptions.Item label="Status"><Tag color={colors[order.status]}>{order.status}</Tag></Descriptions.Item><Descriptions.Item label="Items">{order.items.reduce((sum, item) => sum + item.quantity, 0)} units</Descriptions.Item><Descriptions.Item label="Total"><strong>{formatCurrency(order.total)}</strong></Descriptions.Item></Descriptions></Card></Col>
            </Row>
        </>
    );
}
