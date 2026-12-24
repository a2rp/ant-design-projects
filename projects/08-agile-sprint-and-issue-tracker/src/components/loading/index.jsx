import styles from "./styles.module.css";

const Loading = () => {
    return (
        <div className={styles.wrapper} role="status" aria-label="Loading">
            <div className={styles.spinner} aria-hidden="true" />
        </div>
    );
};

export default Loading;
