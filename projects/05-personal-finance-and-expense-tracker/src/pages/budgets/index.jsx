import { Typography } from "antd";
import styles from "./styles.module.css";

const Page = () => (
    <section className={styles.wrapper}>
        <Typography.Title level={1}>Budgets</Typography.Title>
        <Typography.Paragraph type="secondary">Review monthly category limits and spending progress here.</Typography.Paragraph>
    </section>
);

export default Page;
