import { Breadcrumb, Space, Typography } from "antd";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

export default function PageHeader({ title, description, breadcrumb = [], extra }) {
    const items = [
        { title: <NavLink to="/">Overview</NavLink> },
        ...breadcrumb.map((item) => ({
            title: item.to ? <NavLink to={item.to}>{item.label}</NavLink> : item.label,
        })),
    ];

    return (
        <section className={styles.wrapper}>
            <Breadcrumb items={items} />
            <div className={styles.row}>
                <div>
                    <Typography.Title level={1} className={styles.title}>{title}</Typography.Title>
                    {description && <Typography.Paragraph className={styles.description}>{description}</Typography.Paragraph>}
                </div>
                {extra && <Space wrap>{extra}</Space>}
            </div>
        </section>
    );
}
