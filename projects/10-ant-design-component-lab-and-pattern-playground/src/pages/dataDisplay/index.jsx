import { useMemo, useState } from "react";
import { Avatar, Badge, Calendar, Card, Descriptions, Empty, List, Progress, Statistic, Table, Tag, Timeline, Tree, Typography } from "antd";
import { ApartmentOutlined, CheckCircleOutlined, ClockCircleOutlined } from "@ant-design/icons";
import PageShell from "../../components/pageShell";
import styles from "./styles.module.css";

const products = [
    { key: "1", name: "Wireless scanner", category: "Electronics", status: "In stock", stock: 42, price: 129.99 },
    { key: "2", name: "Thermal label roll", category: "Office", status: "Low stock", stock: 18, price: 24.5 },
    { key: "3", name: "Monitor arm", category: "Furniture", status: "In stock", stock: 64, price: 89 },
    { key: "4", name: "Shipping gloves", category: "Safety", status: "Out of stock", stock: 0, price: 18.75 },
    { key: "5", name: "Docking station", category: "Electronics", status: "In stock", stock: 31, price: 219 },
];

const treeData = [{ title: "Design system", key: "0", icon: <ApartmentOutlined />, children: [{ title: "Foundations", key: "0-0" }, { title: "Components", key: "0-1", children: [{ title: "Data display", key: "0-1-0" }, { title: "Forms", key: "0-1-1" }] }] }];

const DataDisplay = () => {
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const columns = useMemo(() => [
        { title: "Product", dataIndex: "name", sorter: (a, b) => a.name.localeCompare(b.name) },
        { title: "Category", dataIndex: "category", filters: [{ text: "Electronics", value: "Electronics" }, { text: "Office", value: "Office" }, { text: "Furniture", value: "Furniture" }, { text: "Safety", value: "Safety" }], onFilter: (value, row) => row.category === value },
        { title: "Stock", dataIndex: "stock", sorter: (a, b) => a.stock - b.stock },
        { title: "Price", dataIndex: "price", render: (value) => `$${value.toFixed(2)}`, sorter: (a, b) => a.price - b.price },
        { title: "Status", dataIndex: "status", render: (value) => <Tag color={value === "In stock" ? "green" : value === "Low stock" ? "orange" : "red"}>{value}</Tag> },
    ], []);

    return (
        <PageShell eyebrow="COMPONENT CATEGORY" title="Data Display" description="Organize dense information with tables, hierarchy, metrics, and status patterns.">
            <div className={styles.grid}>
                <Card title="Inventory table" className={`${styles.wide} ${styles.table}`} extra={<Badge count={selectedRowKeys.length} showZero color="#1677ff" />}>
                    <Table rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }} columns={columns} dataSource={products} pagination={{ pageSize: 4 }} size="middle" />
                </Card>
                <Card title="Metrics">
                    <Statistic title="Monthly orders" value={1284} suffix="orders" /><Progress percent={72} status="active" strokeColor="#1677ff" /><Typography.Text type="secondary">72% of the quarterly target</Typography.Text>
                </Card>
                <Card title="Hierarchy">
                    <Tree showIcon defaultExpandAll treeData={treeData} />
                </Card>
                <Card title="Calendar"><Calendar fullscreen={false} /></Card>
                <Card title="Descriptions">
                    <Descriptions column={1} size="small" items={[{ key: "1", label: "Owner", children: <SpaceAvatar /> }, { key: "2", label: "Status", children: <Tag color="green">Healthy</Tag> }, { key: "3", label: "Updated", children: "Today, 10:24 AM" }]} />
                </Card>
                <Card title="Activity timeline">
                    <Timeline items={[{ color: "green", dot: <CheckCircleOutlined />, children: "Release approved" }, { color: "blue", dot: <ClockCircleOutlined />, children: "QA review in progress" }, { children: "Design tokens synced" }]} />
                </Card>
                <Card title="Recent contributors" className={styles.wide}>
                    <List dataSource={["Ashish Ranjan", "Priya Shah", "Jordan Lee"]} renderItem={(name, index) => <List.Item><List.Item.Meta avatar={<Avatar>{name[0]}</Avatar>} title={name} description={index === 0 ? "Updated table patterns" : "Reviewed component examples"} /></List.Item>} />
                    <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description="No archived records" />
                </Card>
            </div>
        </PageShell>
    );
};

const SpaceAvatar = () => <span><Avatar size="small" style={{ marginRight: 8 }}>AR</Avatar>Ashish Ranjan</span>;

export default DataDisplay;
