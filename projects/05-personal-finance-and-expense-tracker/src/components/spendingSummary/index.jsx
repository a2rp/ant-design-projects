import { useContext, useMemo } from "react";
import { Bar } from "@ant-design/charts";
import { Card, Empty, Typography } from "antd";

import { calculateCategorySpend, formatCurrency } from "../../utils/finance";
import { ThemeContext } from "../../theme/ThemeContext";
import styles from "./styles.module.css";

const SpendingSummary = ({ transactions, categories, monthLabel }) => {
    const { theme } = useContext(ThemeContext);
    const data = useMemo(() => {
        const totals = calculateCategorySpend(transactions);
        return categories
            .filter(({ kind }) => kind !== "income")
            .map((category) => ({
                category: category.id === "food" ? "Food" : category.id === "subscriptions" ? "Subs." : category.label,
                amount: totals.get(category.id) ?? 0,
            }))
            .filter(({ amount }) => amount > 0)
            .sort((a, b) => b.amount - a.amount);
    }, [categories, transactions]);

    const chartConfig = {
        data,
        xField: "category",
        yField: "amount",
        colorField: "category",
        theme: theme === "dark" ? "classicDark" : "classic",
        scale: {
            color: { range: ["#555b66", "#68707c", "#7b828e", "#8d949e", "#9fa5ae", "#b1b6bd", "#c2c6cc"] },
        },
        legend: false,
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
        style: { radius: 5 },
        height: Math.max(210, data.length * 44),
        padding: [12, 24, 30, 180],
    };

    return (
        <Card className={styles.card} title="Spending by category" extra={<Typography.Text type="secondary">{monthLabel}</Typography.Text>}>
            {data.length ? (
                <div className={styles.chart} role="img" aria-label={`Expense amounts grouped by category for ${monthLabel}`}>
                    <Bar {...chartConfig} />
                </div>
            ) : <Empty description="No sample expenses for this month yet." />}
        </Card>
    );
};

export default SpendingSummary;
