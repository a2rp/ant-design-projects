import { useState } from "react";
import { Drawer, Input, Menu, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { NavLink, useLocation } from "react-router-dom";

import { config } from "../../config";
import styles from "./styles.module.css";

const SliderMenu = ({ open, onClose }) => {
    const [search, setSearch] = useState("");
    const { pathname } = useLocation();
    const query = search.trim().toLocaleLowerCase();
    const navigation = config.navigation.filter(({ label, description }) =>
        `${label} ${description}`.toLocaleLowerCase().includes(query),
    );
    const items = navigation.map(({ path, label, description, icon: Icon }) => ({
        key: path,
        icon: <Icon aria-hidden="true" />,
        label: (
            <NavLink to={path} end={path === "/"} onClick={onClose}>
                <span className={styles.label}>{label}</span>
                <span className={styles.description}>{description}</span>
            </NavLink>
        ),
    }));

    return (
        <Drawer
            title={<div className={styles.title}><strong>Pages</strong><Typography.Text type="secondary">Choose an area to explore</Typography.Text></div>}
            placement="right"
            width="min(360px, 100vw)"
            open={open}
            onClose={onClose}
            destroyOnHidden
        >
            <Input
                allowClear
                autoFocus={open}
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                prefix={<SearchOutlined aria-hidden="true" />}
                placeholder="Search pages..."
                aria-label="Search pages"
                className={styles.search}
            />
            <Menu
                mode="inline"
                className={styles.menu}
                selectedKeys={[pathname]}
                items={items}
                aria-label="Finance tracker pages"
            />
            {navigation.length === 0 && <Typography.Text type="secondary">No pages match that search.</Typography.Text>}
        </Drawer>
    );
};

export default SliderMenu;
