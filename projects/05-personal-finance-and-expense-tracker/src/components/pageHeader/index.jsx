import { Breadcrumb, Flex, Typography } from "antd";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./styles.module.css";

const PageHeader = ({ title, description, extra }) => {
    const { pathname } = useLocation();
    const items = pathname === "/" ? [] : [
        { title: <NavLink to="/">Overview</NavLink> },
        { title },
    ];

    return (
        <header className={styles.wrapper}>
            {items.length > 0 && <Breadcrumb className={styles.breadcrumb} items={items} />}
            <Flex align="flex-end" justify="space-between" wrap="wrap" gap={16}>
                <div className={styles.copy}>
                    <Typography.Title level={1}>{title}</Typography.Title>
                    <Typography.Paragraph type="secondary">{description}</Typography.Paragraph>
                </div>
                {extra && <div className={styles.extra}>{extra}</div>}
            </Flex>
        </header>
    );
};

export default PageHeader;
