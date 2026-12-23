import { Collapse, Typography } from "antd";
import styles from "./styles.module.css";

const FaqSection = ({ items }) => (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
        <div className={styles.heading}>
            <Typography.Text className={styles.eyebrow}>
                Helpful details
            </Typography.Text>
            <Typography.Title id="faq-title" level={2}>
                Frequently asked questions.
            </Typography.Title>
            <Typography.Paragraph>
                A few clear answers about plans, the sample pricing, and this demo.
            </Typography.Paragraph>
        </div>
        <Collapse
            className={styles.collapse}
            items={items.map((item) => ({
                key: item.key,
                label: item.question,
                children: <Typography.Paragraph>{item.answer}</Typography.Paragraph>,
            }))}
            expandIconPosition="end"
        />
    </section>
);

export default FaqSection;
