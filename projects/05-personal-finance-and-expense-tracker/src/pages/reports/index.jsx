import { Typography } from "antd";
import styles from "./styles.module.css";

const Page = () => (
    <section className={styles.wrapper}>
        <Typography.Title level={1}>Reports</Typography.Title>
        <Typography.Paragraph type="secondary">Explore sample income and spending trends here.</Typography.Paragraph>
    </section>
);

export default Page;
