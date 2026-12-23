import { useMemo, useState } from "react";
import { Alert, App as AntdApp, Button, Card, DatePicker, Flex, Input, Popconfirm, Select, Space, Table, Tag, Typography } from "antd";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";

import TransactionDrawer from "../../components/transactionDrawer";
import { categories, demoNotice } from "../../data/financeData";
import useFinance from "../../state/useFinance";
import { filterTransactions, formatCurrency, formatDate } from "../../utils/finance";
import styles from "./styles.module.css";

const Transactions = () => {
    const { transactions, setTransactions } = useFinance();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState(null);
    const [search, setSearch] = useState("");
    const [type, setType] = useState("all");
    const [categoryId, setCategoryId] = useState("all");
    const [dateRange, setDateRange] = useState(null);
    const { message } = AntdApp.useApp();
    const categoryById = useMemo(() => new Map(categories.map((item) => [item.id, item])), []);
    const filteredData = useMemo(() => filterTransactions(transactions, {
        search,
        type,
        categoryId,
        startDate: dateRange?.[0]?.format("YYYY-MM-DD"),
        endDate: dateRange?.[1]?.format("YYYY-MM-DD"),
    }), [categoryId, dateRange, search, transactions, type]);

    const openEditDrawer = (transaction) => {
        setEditingTransaction(transaction);
        setDrawerOpen(true);
    };

    const handleDelete = (id) => {
        setTransactions((current) => current.filter((item) => item.id !== id));
        message.success("Sample transaction removed.");
    };

    const columns = [
        { title: "Date", dataIndex: "date", key: "date", sorter: (a, b) => a.date.localeCompare(b.date), render: formatDate, width: 150 },
        { title: "Description", dataIndex: "description", key: "description", sorter: (a, b) => a.description.localeCompare(b.description), render: (value) => <Typography.Text strong>{value}</Typography.Text>, width: 240 },
        { title: "Category", dataIndex: "categoryId", key: "category", render: (value) => categoryById.get(value)?.label ?? "Other", width: 170 },
        { title: "Type", dataIndex: "type", key: "type", render: (value) => <Tag color={value === "income" ? "green" : "default"}>{value === "income" ? "Income" : "Expense"}</Tag>, width: 120 },
        { title: "Amount", dataIndex: "amount", key: "amount", align: "right", sorter: (a, b) => a.amount - b.amount, render: (value, record) => <Typography.Text strong type={record.type === "income" ? "success" : undefined}>{record.type === "income" ? "+ " : "− "}{formatCurrency(value)}</Typography.Text>, width: 160 },
        {
            title: "Actions",
            key: "actions",
            fixed: "right",
            width: 145,
            render: (_, record) => (
                <Space size="small">
                    <Button type="text" size="small" icon={<EditOutlined />} aria-label={`Edit ${record.description}`} onClick={() => openEditDrawer(record)} />
                    <Popconfirm
                        title="Remove this sample transaction?"
                        description="This only changes the current demo session."
                        okText="Remove"
                        cancelText="Keep"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => handleDelete(record.id)}
                    >
                        <Button type="text" size="small" danger aria-label={`Delete ${record.description}`}>Delete</Button>
                    </Popconfirm>
                </Space>
            ),
        },
    ];

    const clearFilters = () => {
        setSearch("");
        setType("all");
        setCategoryId("all");
        setDateRange(null);
    };

    const openAddDrawer = () => {
        setEditingTransaction(null);
        setDrawerOpen(true);
    };

    const handleSave = (values) => {
        if (editingTransaction) {
            setTransactions((current) => current.map((item) => item.id === editingTransaction.id ? { ...values, id: item.id } : item));
            message.success("Sample transaction updated.");
        } else {
            setTransactions((current) => [{ ...values, id: `txn-${Date.now()}` }, ...current]);
            message.success("Sample transaction added.");
        }
        setDrawerOpen(false);
        setEditingTransaction(null);
    };

    return (
        <section className={styles.wrapper}>
            <Flex align="flex-end" justify="space-between" wrap="wrap" gap={12}>
                <div>
                    <Typography.Title level={1}>Transactions</Typography.Title>
                    <Typography.Paragraph type="secondary">Browse and filter the fictional income and expenses that power this demo.</Typography.Paragraph>
                </div>
                <Space wrap>
                    <Typography.Text type="secondary">Showing {filteredData.length} of {transactions.length} sample entries</Typography.Text>
                    <Button type="primary" icon={<PlusOutlined />} onClick={openAddDrawer}>Add transaction</Button>
                </Space>
            </Flex>
            <Alert type="info" showIcon message={demoNotice} />
            <Card className={styles.tableCard}>
                <Space className={styles.filters} wrap size={[10, 10]}>
                    <Input.Search allowClear aria-label="Search transactions" placeholder="Search descriptions..." value={search} onChange={(event) => setSearch(event.target.value)} className={styles.search} />
                    <Select aria-label="Filter by transaction type" value={type} onChange={setType} className={styles.filterSelect} options={[{ value: "all", label: "All types" }, { value: "income", label: "Income" }, { value: "expense", label: "Expenses" }]} />
                    <Select aria-label="Filter by category" value={categoryId} onChange={setCategoryId} className={styles.filterSelect} options={[{ value: "all", label: "All categories" }, ...categories.map(({ id, label }) => ({ value: id, label }))]} />
                    <DatePicker.RangePicker aria-label="Filter by date range" value={dateRange} onChange={setDateRange} className={styles.dateRange} />
                    <Button onClick={clearFilters}>Clear filters</Button>
                </Space>
                <Table rowKey="id" columns={columns} dataSource={filteredData} pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: [8, 16, 32] }} scroll={{ x: 900 }} />
            </Card>
            <TransactionDrawer
                open={drawerOpen}
                transaction={editingTransaction}
                categories={categories}
                onClose={() => { setDrawerOpen(false); setEditingTransaction(null); }}
                onSave={handleSave}
            />
        </section>
    );
};

export default Transactions;
