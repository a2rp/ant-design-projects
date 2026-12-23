import { useMemo } from "react";
import { Alert, Card, Flex, Table, Tag, Typography } from "antd";

import { categories, demoNotice, sampleTransactions } from "../../data/financeData";
import { formatCurrency, formatDate } from "../../utils/finance";
import styles from "./styles.module.css";

const Transactions = () => {
    const categoryById = useMemo(() => new Map(categories.map((item) => [item.id, item])), []);
    const columns = [
        {
            title: "Date",
            dataIndex: "date",
            key: "date",
            sorter: (a, b) => a.date.localeCompare(b.date),
            render: formatDate,
            width: 150,
        },
        {
            title: "Description",
            dataIndex: "description",
            key: "description",
            sorter: (a, b) => a.description.localeCompare(b.description),
            render: (value) => <Typography.Text strong>{value}</Typography.Text>,
            width: 240,
        },
        {
            title: "Category",
            dataIndex: "categoryId",
            key: "category",
            render: (value) => categoryById.get(value)?.label ?? "Other",
            width: 170,
        },
        {
            title: "Type",
            dataIndex: "type",
            key: "type",
            render: (value) => <Tag color={value === "income" ? "green" : "default"}>{value === "income" ? "Income" : "Expense"}</Tag>,
            width: 120,
        },
        {
            title: "Amount",
            dataIndex: "amount",
            key: "amount",
            align: "right",
            sorter: (a, b) => a.amount - b.amount,
            render: (value, record) => (
                <Typography.Text strong type={record.type === "income" ? "success" : undefined}>
                    {record.type === "income" ? "+ " : "− "}{formatCurrency(value)}
                </Typography.Text>
            ),
            width: 160,
        },
    ];

    return (
        <section className={styles.wrapper}>
            <Flex align="flex-end" justify="space-between" wrap="wrap" gap={12}>
                <div>
                    <Typography.Title level={1}>Transactions</Typography.Title>
                    <Typography.Paragraph type="secondary">Browse the fictional income and expenses that power this demo.</Typography.Paragraph>
                </div>
                <Typography.Text type="secondary">{sampleTransactions.length} sample entries</Typography.Text>
            </Flex>
            <Alert type="info" showIcon message={demoNotice} />
            <Card className={styles.tableCard}>
                <Table
                    rowKey="id"
                    columns={columns}
                    dataSource={sampleTransactions}
                    pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: [8, 16, 32] }}
                    scroll={{ x: 760 }}
                />
            </Card>
        </section>
    );
};

export default Transactions;
