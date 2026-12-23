import { useMemo, useState } from "react";
import { Alert, App as AntdApp, Button, Card, Col, Flex, Progress, Row, Tag, Typography } from "antd";
import { EditOutlined } from "@ant-design/icons";

import BudgetForm from "../../components/budgetForm";
import SummaryCard from "../../components/summaryCard";
import { categories, demoNotice } from "../../data/financeData";
import useFinance from "../../state/useFinance";
import { calculateCategorySpend, formatCurrency, getCurrentMonthLabel } from "../../utils/finance";
import styles from "./styles.module.css";

const Budgets = () => {
    const { transactions, budgets, setBudgets } = useFinance();
    const [editingBudget, setEditingBudget] = useState(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { message } = AntdApp.useApp();
    const categoryById = useMemo(() => new Map(categories.map((item) => [item.id, item])), []);
    const categorySpend = useMemo(() => calculateCategorySpend(transactions), [transactions]);
    const budgetTotal = budgets.reduce((total, budget) => total + budget.monthlyLimit, 0);
    const spentTotal = [...categorySpend.values()].reduce((total, amount) => total + amount, 0);
    const remainingTotal = budgetTotal - spentTotal;

    const handleEdit = (budget) => {
        setEditingBudget(budget);
        setDrawerOpen(true);
    };

    const handleSave = (monthlyLimit) => {
        setBudgets((current) => current.map((item) => item.id === editingBudget.id ? { ...item, monthlyLimit } : item));
        message.success("Sample monthly budget updated.");
        setDrawerOpen(false);
        setEditingBudget(null);
    };

    const editingCategory = categories.find(({ id }) => id === editingBudget?.categoryId);

    return (
        <section className={styles.wrapper}>
            <Flex align="flex-end" justify="space-between" wrap="wrap" gap={12}>
                <div>
                    <Typography.Title level={1}>Budgets</Typography.Title>
                    <Typography.Paragraph type="secondary">Simple monthly limits to help keep sample spending in perspective.</Typography.Paragraph>
                </div>
                <Tag>{getCurrentMonthLabel()}</Tag>
            </Flex>
            <Alert type="info" showIcon message={demoNotice} />

            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} xl={8}><SummaryCard title="Monthly limits" value={budgetTotal} /></Col>
                <Col xs={24} sm={12} xl={8}><SummaryCard title="Sample spending" value={spentTotal} /></Col>
                <Col xs={24} sm={12} xl={8}><SummaryCard title={remainingTotal >= 0 ? "Room left" : "Over plan by"} value={Math.abs(remainingTotal)} tone={remainingTotal >= 0 ? "positive" : undefined} /></Col>
            </Row>

            <div className={styles.grid}>
                {budgets.map((budget) => {
                    const category = categoryById.get(budget.categoryId);
                    const spent = categorySpend.get(budget.categoryId) ?? 0;
                    const remaining = budget.monthlyLimit - spent;
                    const percent = Math.round((spent / budget.monthlyLimit) * 100);
                    const overBudget = percent > 100;

                    return (
                        <Card key={budget.id} className={styles.budgetCard}>
                            <Flex justify="space-between" align="center" gap={12}>
                                <Typography.Title level={4}>{category?.label ?? "Other"}</Typography.Title>
                                <Tag color={overBudget ? "red" : percent >= 85 ? "gold" : "default"}>{overBudget ? "Over limit" : `${percent}% used`}</Tag>
                            </Flex>
                            <Typography.Text type="secondary">Monthly limit</Typography.Text>
                            <Typography.Title level={3} className={styles.limit}>{formatCurrency(budget.monthlyLimit)}</Typography.Title>
                            <Progress percent={Math.min(100, percent)} status={overBudget ? "exception" : "normal"} />
                            <Flex justify="space-between" gap={12} className={styles.details}>
                                <Typography.Text type="secondary">Spent {formatCurrency(spent)}</Typography.Text>
                                <Typography.Text type={remaining < 0 ? "danger" : "secondary"}>{remaining < 0 ? "Over " : "Left "}{formatCurrency(Math.abs(remaining))}</Typography.Text>
                            </Flex>
                            <Button className={styles.editButton} icon={<EditOutlined />} onClick={() => handleEdit(budget)}>Edit limit</Button>
                        </Card>
                    );
                })}
            </div>

            <Card className={styles.note}>
                <Typography.Title level={4}>How this demo counts budgets</Typography.Title>
                <Typography.Paragraph type="secondary">Category spending is calculated from the fictional expense entries shown on the Transactions page. Changing sample records or limits affects the other screens in this open browser session; refreshing resets the demo.</Typography.Paragraph>
            </Card>
            <BudgetForm
                open={drawerOpen}
                budget={editingBudget}
                category={editingCategory}
                onClose={() => { setDrawerOpen(false); setEditingBudget(null); }}
                onSave={handleSave}
            />
        </section>
    );
};

export default Budgets;
