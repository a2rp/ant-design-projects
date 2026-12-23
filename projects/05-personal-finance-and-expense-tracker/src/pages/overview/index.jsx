import { useMemo, useState } from "react";
import { Alert, Button, Card, Col, Flex, List, Progress, Row, Select, Space, Tag, Typography } from "antd";
import { ArrowDownOutlined, ArrowRightOutlined, ArrowUpOutlined, WalletOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";

import { categories, demoNotice } from "../../data/financeData";
import useFinance from "../../state/useFinance";
import SummaryCard from "../../components/summaryCard";
import SpendingSummary from "../../components/spendingSummary";
import { calculateCategorySpend, formatCurrency, formatDate, getCurrentMonthKey, getMonthKey, summarizeTransactions } from "../../utils/finance";
import styles from "./styles.module.css";

const buildMonthOptions = () => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, offset) => {
        const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
        const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        return { value, label: new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(date) };
    });
};

const monthOptions = buildMonthOptions();

const Overview = () => {
    const [month, setMonth] = useState(getCurrentMonthKey());
    const { transactions, budgets } = useFinance();
    const monthTransactions = useMemo(() => transactions.filter((item) => getMonthKey(item.date) === month), [month, transactions]);
    const summary = useMemo(() => summarizeTransactions(monthTransactions), [monthTransactions]);
    const categorySpend = useMemo(() => calculateCategorySpend(monthTransactions), [monthTransactions]);
    const monthLabel = monthOptions.find((option) => option.value === month)?.label ?? month;
    const totalBudget = budgets.reduce((total, item) => total + item.monthlyLimit, 0);
    const budgetLeft = totalBudget - summary.expenses;
    const recentTransactions = [...monthTransactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
    const categoryById = new Map(categories.map((item) => [item.id, item]));

    return (
        <section className={styles.wrapper}>
            <Flex className={styles.pageHeading} align="center" justify="space-between" wrap="wrap" gap={16}>
                <div>
                    <Typography.Title level={1}>Your money, clearly in view.</Typography.Title>
                    <Typography.Paragraph type="secondary">A simple look at this month’s sample income, spending, and plans.</Typography.Paragraph>
                </div>
                <Select aria-label="Choose overview month" value={month} options={monthOptions} onChange={setMonth} className={styles.monthSelect} />
            </Flex>

            <Alert className={styles.notice} type="info" showIcon message={demoNotice} />

            <Row gutter={[16, 16]} className={styles.summaryGrid}>
                <Col xs={24} sm={12} xl={6}><SummaryCard title="Income" value={summary.income} icon={<ArrowDownOutlined />} tone="positive" /></Col>
                <Col xs={24} sm={12} xl={6}><SummaryCard title="Expenses" value={summary.expenses} icon={<ArrowUpOutlined />} /></Col>
                <Col xs={24} sm={12} xl={6}><SummaryCard title="Net cash flow" value={summary.balance} tone={summary.balance >= 0 ? "positive" : undefined} /></Col>
                <Col xs={24} sm={12} xl={6}><SummaryCard title="Budget remaining" value={budgetLeft} icon={<WalletOutlined />} tone={budgetLeft >= 0 ? "positive" : undefined} /></Col>
            </Row>

            <Row gutter={[20, 20]} className={styles.contentGrid}>
                <Col xs={24} xl={14}>
                    <Card title="Recent activity" extra={<NavLink to="/transactions">View all <ArrowRightOutlined /></NavLink>} className={styles.panel}>
                        {recentTransactions.length ? (
                            <List
                                dataSource={recentTransactions}
                                renderItem={(item) => {
                                    const category = categoryById.get(item.categoryId);
                                    return (
                                        <List.Item key={item.id}>
                                            <List.Item.Meta title={item.description} description={`${category?.label ?? "Other"} · ${formatDate(item.date)}`} />
                                            <Typography.Text strong className={item.type === "income" ? styles.income : undefined}>
                                                {item.type === "income" ? "+ " : "− "}{formatCurrency(item.amount)}
                                            </Typography.Text>
                                        </List.Item>
                                    );
                                }}
                            />
                        ) : <Typography.Text type="secondary">There are no sample transactions for this month.</Typography.Text>}
                    </Card>
                </Col>

                <Col xs={24} xl={10}>
                    <Card title="Budget snapshot" extra={<NavLink to="/budgets">Manage budgets <ArrowRightOutlined /></NavLink>} className={styles.panel}>
                        <Space direction="vertical" size="large" className={styles.budgetList}>
                            {budgets.slice(0, 5).map((budget) => {
                                const category = categoryById.get(budget.categoryId);
                                const spent = categorySpend.get(budget.categoryId) ?? 0;
                                const percent = Math.min(100, Math.round((spent / budget.monthlyLimit) * 100));
                                return (
                                    <div className={styles.budgetItem} key={budget.id}>
                                        <Flex justify="space-between" align="center" gap={12}>
                                            <Typography.Text strong>{category?.label ?? "Other"}</Typography.Text>
                                            <Tag>{formatCurrency(spent)} / {formatCurrency(budget.monthlyLimit)}</Tag>
                                        </Flex>
                                        <Progress percent={percent} showInfo={false} strokeColor={percent >= 90 ? "#8b5e5e" : undefined} />
                                    </div>
                                );
                            })}
                        </Space>
                    </Card>
                </Col>
            </Row>

            <SpendingSummary transactions={monthTransactions} categories={categories} monthLabel={monthLabel} />

            <Card className={styles.nextStep}>
                <div>
                    <Typography.Title level={3}>Keep your plan in view</Typography.Title>
                    <Typography.Text type="secondary">Review activity or adjust a monthly category limit whenever you need.</Typography.Text>
                </div>
                <Space wrap>
                    <NavLink to="/transactions"><Button>Review transactions</Button></NavLink>
                    <NavLink to="/budgets"><Button type="primary">Open budgets</Button></NavLink>
                </Space>
            </Card>
        </section>
    );
};

export default Overview;
