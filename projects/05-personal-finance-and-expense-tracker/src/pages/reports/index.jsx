import { useContext, useMemo, useState } from "react";
import dayjs from "dayjs";
import { Alert, Card, Col, DatePicker, Empty, Flex, Progress, Row, Segmented, Space, Typography } from "antd";
import { Column } from "@ant-design/charts";

import PageHeader from "../../components/pageHeader";
import SummaryCard from "../../components/summaryCard";
import { categories, demoNotice } from "../../data/financeData";
import useFinance from "../../state/useFinance";
import { ThemeContext } from "../../theme/ThemeContext";
import { calculateCategorySpend, filterTransactions, formatCurrency, getMonthlyTrend, summarizeTransactions } from "../../utils/finance";
import styles from "./styles.module.css";

const Reports = () => {
    const { theme } = useContext(ThemeContext);
    const { transactions } = useFinance();
    const [period, setPeriod] = useState("6m");
    const [dateRange, setDateRange] = useState(() => {
        const end = dayjs().endOf("day");
        return [end.subtract(5, "month").startOf("month"), end];
    });

    const applyPreset = (value) => {
        setPeriod(value);
        const end = dayjs().endOf("day");
        const start = value === "30d"
            ? end.subtract(29, "day").startOf("day")
            : value === "90d"
                ? end.subtract(89, "day").startOf("day")
                : end.subtract(5, "month").startOf("month");
        setDateRange([start, end]);
    };

    const startDate = dateRange?.[0]?.format("YYYY-MM-DD");
    const endDate = dateRange?.[1]?.format("YYYY-MM-DD");
    const reportTransactions = useMemo(
        () => filterTransactions(transactions, { startDate, endDate }),
        [endDate, startDate, transactions],
    );
    const summary = useMemo(() => summarizeTransactions(reportTransactions), [reportTransactions]);
    const categorySpend = useMemo(() => calculateCategorySpend(reportTransactions), [reportTransactions]);
    const categoryRows = categories
        .filter(({ kind }) => kind !== "income")
        .map((category) => ({ ...category, amount: categorySpend.get(category.id) ?? 0 }))
        .filter(({ amount }) => amount > 0)
        .sort((a, b) => b.amount - a.amount);
    const monthLabel = period === "custom"
        ? dateRange
            ? `${dateRange[0].format("MMM D, YYYY")} – ${dateRange[1].format("MMM D, YYYY")}`
            : "All sample records"
        : period === "30d"
            ? "Last 30 days"
            : period === "90d"
                ? "Last 90 days"
                : "Recent 6 months";
    const chartData = useMemo(() => getMonthlyTrend(reportTransactions, 6).flatMap((month) => [
        { month: month.month, type: "Income", amount: month.income },
        { month: month.month, type: "Expenses", amount: month.expenses },
    ]), [reportTransactions]);
    const chartConfig = {
        data: chartData,
        xField: "month",
        yField: "amount",
        colorField: "type",
        theme: theme === "dark" ? "classicDark" : "classic",
        scale: { color: { range: ["#626a76", "#aab0b8"] } },
        group: true,
        legend: {
            color: {
                position: "bottom",
                itemLabelFill: theme === "dark" ? "#c4c7ce" : "#363a40",
                itemLabelFillOpacity: 1,
            },
        },
        axis: {
            x: {
                title: false,
                labelFill: theme === "dark" ? "#c4c7ce" : "#42464d",
                labelFillOpacity: 1,
                labelOpacity: 1,
            },
            y: {
                title: false,
                labelFill: theme === "dark" ? "#c4c7ce" : "#52565f",
                labelFillOpacity: 1,
                labelOpacity: 1,
                gridStroke: theme === "dark" ? "#303238" : "#e5e7eb",
                labelFormatter: (value) => formatCurrency(Number(value)),
            },
        },
        tooltip: { items: [{ channel: "y", valueFormatter: (value) => formatCurrency(Number(value)) }] },
        height: 300,
        padding: [18, 20, 44, 72],
    };
    const maxCategoryAmount = categoryRows[0]?.amount ?? 0;

    return (
        <section className={styles.wrapper}>
            <PageHeader
                title="Reports"
                description="A simple view of sample cash flow and where expenses go."
                extra={(
                    <Space wrap size={[10, 10]} className={styles.filters}>
                        <Segmented
                            aria-label="Report date preset"
                            value={period === "custom" ? undefined : period}
                            options={[{ label: "30 days", value: "30d" }, { label: "90 days", value: "90d" }, { label: "6 months", value: "6m" }]}
                            onChange={applyPreset}
                        />
                        <DatePicker.RangePicker
                            aria-label="Choose custom report date range"
                            value={period === "custom" ? dateRange : null}
                            onChange={(dates) => { setPeriod("custom"); setDateRange(dates); }}
                        />
                    </Space>
                )}
            />
            <Alert type="info" showIcon message={demoNotice} />

            <Row gutter={[16, 16]}>
                <Col xs={24} sm={12} xl={8}><SummaryCard title="Income in range" value={summary.income} tone="positive" /></Col>
                <Col xs={24} sm={12} xl={8}><SummaryCard title="Expenses in range" value={summary.expenses} /></Col>
                <Col xs={24} sm={12} xl={8}><SummaryCard title="Net cash flow" value={summary.balance} tone={summary.balance >= 0 ? "positive" : undefined} /></Col>
            </Row>

            <Row gutter={[18, 18]} align="stretch">
                <Col xs={24} xl={15}>
                    <Card title="Income and expenses" extra={<Typography.Text type="secondary">{monthLabel}</Typography.Text>} className={styles.card}>
                        {reportTransactions.length ? <Column {...chartConfig} /> : <Empty description="No sample records for this date range." />}
                    </Card>
                </Col>
                <Col xs={24} xl={9}>
                    <Card title="Expense categories" className={styles.card}>
                        {categoryRows.length ? (
                            <Space direction="vertical" size="large" className={styles.categoryList}>
                                {categoryRows.map((category) => (
                                    <div key={category.id} className={styles.category}>
                                        <Flex justify="space-between" gap={12}>
                                            <Typography.Text strong>{category.label}</Typography.Text>
                                            <Typography.Text>{formatCurrency(category.amount)}</Typography.Text>
                                        </Flex>
                                        <Progress percent={Math.round((category.amount / maxCategoryAmount) * 100)} showInfo={false} strokeColor="var(--color-text-muted)" />
                                    </div>
                                ))}
                            </Space>
                        ) : <Empty description="No sample expenses for this date range." />}
                    </Card>
                </Col>
            </Row>
        </section>
    );
};

export default Reports;
