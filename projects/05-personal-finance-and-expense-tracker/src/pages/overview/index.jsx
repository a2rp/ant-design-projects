import { Typography } from "antd";
import styles from "./styles.module.css";

const Page = () => (
    <section className={styles.wrapper}>
        <Typography.Title level={1}>Overview</Typography.Title>
        <Typography.Paragraph type="secondary">Your monthly finance summary will appear here.</Typography.Paragraph>
    </section>
);

export default Page;
