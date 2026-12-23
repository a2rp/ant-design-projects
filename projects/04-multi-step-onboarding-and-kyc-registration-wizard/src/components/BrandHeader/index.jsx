import { SafetyCertificateOutlined } from "@ant-design/icons";
import styles from "./styles.module.css";

const BrandHeader = () => (
    <header className={styles.header}>
        <a className={styles.brand} href="#main-content" aria-label="Taskflow Onboarding home">
            <img src="/logo.png" alt="" className={styles.logo} />
            <span className={styles.brandText}>
                <strong>Taskflow</strong>
                <span>Onboarding</span>
            </span>
        </a>
        <span className={styles.demoBadge}>
            <SafetyCertificateOutlined aria-hidden="true" />
            <span>Local demo</span>
        </span>
    </header>
);

export default BrandHeader;
