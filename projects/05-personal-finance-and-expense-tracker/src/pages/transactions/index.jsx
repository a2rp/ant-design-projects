import { Typography } from "antd";
import styles from "./styles.module.css";

const Page = () => (
    <section className={styles.wrapper}>
        <Typography.Title level={1}>Transactions</Typography.Title>
        <Typography.Paragraph type="secondary">Search and organize fictional income and expenses here.</Typography.Paragraph>
    </section>
);

export default Page;
