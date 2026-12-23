import { Card, Statistic } from "antd";
import styles from "./styles.module.css";

const SummaryCard = ({ title, value, icon, tone }) => (
    <Card className={styles.card}>
        <Statistic
            title={title}
            value={value}
            formatter={(amount) => new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
                maximumFractionDigits: 2,
            }).format(Number(amount) || 0)}
            prefix={icon}
            valueStyle={tone === "positive" ? { color: "#47785a" } : undefined}
        />
    </Card>
);

export default SummaryCard;
