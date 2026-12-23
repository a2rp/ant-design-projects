import { useMemo, useState } from "react";
import { Button, Card, Col, DatePicker, Row, Space, Statistic, Table, Typography } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
import { Column, Pie } from "@ant-design/charts";
import dayjs from "dayjs";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency, formatDate } from "../../utils/formatters";

export default function ReportsPage() {
    const { orders, products, categories } = useErpData();
    const [range, setRange] = useState(null);
    const filteredOrders = useMemo(() => orders.filter((order) => {
        const date = dayjs(order.date);
        return !range || (date.isAfter(range[0].startOf("day")) && date.isBefore(range[1].endOf("day")));
    }), [orders, range]);
    const revenue = filteredOrders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0);
    const averageOrder = filteredOrders.length ? revenue / filteredOrders.filter((order) => order.status !== "Cancelled").length : 0;
    const categoryData = categories.map((category) => ({ category: category.name, value: products.filter((product) => product.categoryId === category.id).reduce((sum, product) => sum + product.price * product.stock, 0) })).filter((item) => item.value > 0);
    const monthlyData = [...filteredOrders.reduce((map, order) => {
        if (order.status !== "Cancelled") {
            const month = dayjs(order.date).format("MMM YYYY");
            map.set(month, (map.get(month) || 0) + order.total);
        }
        return map;
    }, new Map())].map(([month, total]) => ({ month, total }));
    const downloadCsv = () => {
        const lines = [["Order", "Customer", "Date", "Status", "Total"], ...filteredOrders.map((order) => [order.id, order.customer, order.date, order.status, order.total])];
        const csv = lines.map((line) => line.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\r\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "northstar-orders-report.csv";
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <>
            <PageHeader title="Reports" description="Explore order revenue and inventory value, then export filtered order records." breadcrumb={[{ label: "Reports" }]} extra={<Button icon={<DownloadOutlined />} onClick={downloadCsv}>Export orders CSV</Button>} />
            <Card style={{ marginBottom: 16 }}><Space wrap><Typography.Text strong>Reporting period</Typography.Text><DatePicker.RangePicker value={range} onChange={setRange} /><Button onClick={() => setRange(null)}>All dates</Button></Space></Card>
            <Row gutter={[16, 16]} style={{ marginBottom: 16 }}><Col xs={24} md={8}><Card><Statistic title="Order revenue" value={revenue} formatter={(value) => formatCurrency(value)} /></Card></Col><Col xs={24} md={8}><Card><Statistic title="Orders in period" value={filteredOrders.length} /></Card></Col><Col xs={24} md={8}><Card><Statistic title="Average order value" value={averageOrder} formatter={(value) => formatCurrency(value)} /></Card></Col></Row>
            <Row gutter={[16, 16]}><Col xs={24} xl={12}><Card title="Revenue by month"><Column data={monthlyData} xField="month" yField="total" height={260} label={{ position: "top", text: (datum) => formatCurrency(datum.total) }} /></Card></Col><Col xs={24} xl={12}><Card title="Current inventory value by category"><Pie data={categoryData} angleField="value" colorField="category" height={260} innerRadius={0.6} label={{ text: "category", position: "spider" }} tooltip={{ items: [{ field: "value", valueFormatter: (value) => formatCurrency(value) }] }} /></Card></Col></Row>
            <Card title="Order records" style={{ marginTop: 16 }}><Table rowKey="id" dataSource={filteredOrders} size="small" pagination={{ pageSize: 8 }} columns={[{ title: "Order", dataIndex: "id" }, { title: "Customer", dataIndex: "customer" }, { title: "Date", dataIndex: "date", render: formatDate }, { title: "Status", dataIndex: "status" }, { title: "Total", dataIndex: "total", align: "right", render: formatCurrency }]} /></Card>
        </>
    );
}
