import { Typography } from "antd";

import styles from "./styles.module.css";

const PageShell = ({ eyebrow, title, description, children }) => {
    return (
        <section className={styles.wrapper}>
            <div className={styles.container}>
                <header className={styles.header}>
                    {eyebrow && (
                        <Typography.Text type="secondary">
                            {eyebrow}
                        </Typography.Text>
                    )}
                    <Typography.Title level={1}>{title}</Typography.Title>
                    {description && (
                        <Typography.Paragraph type="secondary">
                            {description}
                        </Typography.Paragraph>
                    )}
                </header>
                {children}
            </div>
        </section>
    );
};

export default PageShell;
