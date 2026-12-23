import { Spin } from "antd";

import styles from "./styles.module.css";

const Loading = () => {
    return (
        <div className={styles.wrapper} role="status" aria-live="polite">
            <Spin size="large" tip="Loading page" />
        </div>
    );
};

export default Loading;
