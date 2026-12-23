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
                category: category.label,
                amount: totals.get(category.id) ?? 0,
            }))
            .filter(({ amount }) => amount > 0)
            .sort((a, b) => b.amount - a.amount);
    }, [categories, transactions]);

    const chartConfig = useMemo(() => ({
        data,
        xField: "amount",
        yField: "category",
        colorField: "category",
        legend: false,
        axis: {
            x: { title: false, labelFormatter: (value) => formatCurrency(Number(value)) },
            y: { title: false },
        },
        tooltip: {
            items: [{ channel: "y", valueFormatter: (value) => formatCurrency(Number(value)) }],
        },
        style: { radius: 5 },
        height: Math.max(210, data.length * 44),
        padding: [12, 24, 30, 118],
    }), [data, theme]);

    return (
        <Card
            className={styles.card}
            title="Spending by category"
            extra={<Typography.Text type="secondary">{monthLabel}</Typography.Text>}
        >
            {data.length ? (
                <div className={styles.chart} role="img" aria-label={`Expense amounts grouped by category for ${monthLabel}`}>
                    <Bar {...chartConfig} />
                </div>
            ) : (
                <Empty description="No sample expenses for this month yet." />
            )}
        </Card>
    );
};

export default SpendingSummary;
