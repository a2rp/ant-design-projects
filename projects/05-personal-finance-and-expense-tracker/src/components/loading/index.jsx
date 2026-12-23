import { Spin } from "antd";
import styles from "./styles.module.css";

const Loading = () => (
    <div className={styles.wrapper} role="status" aria-live="polite" aria-label="Loading page">
        <Spin size="large" tip="Loading page..." />
    </div>
);

export default Loading;
