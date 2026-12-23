import { CheckOutlined } from "@ant-design/icons";
import { Button, Card, Divider, Tag, Typography } from "antd";
import styles from "./styles.module.css";

const PricingCard = ({ plan, billingCycle, onSelect }) => {
    const isAnnual = billingCycle === "annual";
    const price = isAnnual ? plan.annualMonthlyPrice : plan.monthlyPrice;
    const isFree = price === 0;

    return (
        <Card className={`${styles.card} ${plan.featured ? styles.featured : ""}`}>
            <div className={styles.cardHeading}>
                <div>
                    <Typography.Title level={3}>{plan.name}</Typography.Title>
                    <Typography.Paragraph>{plan.description}</Typography.Paragraph>
                </div>
                {plan.featured && <Tag color="blue">Most popular</Tag>}
            </div>

            <div className={styles.price} aria-label={`${isFree ? "Free" : `$${price}`} ${plan.priceNote}`}>
                <Typography.Text className={styles.amount}>
                    {isFree ? "Free" : `$${price}`}
                </Typography.Text>
                {!isFree && <Typography.Text className={styles.priceUnit}>/ member / month</Typography.Text>}
            </div>
            <Typography.Text className={styles.priceNote}>
                {isAnnual && !isFree ? "Billed annually" : plan.priceNote}
            </Typography.Text>

            <Divider />

            <ul className={styles.features}>
                {plan.features.map((feature) => (
                    <li key={feature}>
                        <CheckOutlined aria-hidden="true" />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>

            <Button
                type={plan.featured ? "primary" : "default"}
                block
                size="large"
                onClick={() => onSelect(plan.name)}
            >
                {plan.action}
            </Button>
        </Card>
    );
};

export default PricingCard;
