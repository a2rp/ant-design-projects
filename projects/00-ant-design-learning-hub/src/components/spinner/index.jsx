import styles from "./styles.module.css";

const Spinner = () => {
    return (
        <div className={styles.spinner} role="status" aria-label="Loading page">
            <span className={styles.spinnerIndicator} />
        </div>
    );
};

export default Spinner;
