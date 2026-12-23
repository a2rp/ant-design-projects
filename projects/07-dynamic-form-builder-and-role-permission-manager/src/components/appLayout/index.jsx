import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
    AppstoreOutlined,
    FileTextOutlined,
    MenuOutlined,
    SafetyCertificateOutlined,
    SettingOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Drawer, Layout, Menu, Typography } from "antd";

import ThemeToggle from "../themeToggle";
import { config } from "../../config";
import styles from "./styles.module.css";

const { Header, Sider, Content, Footer } = Layout;

const navigation = [
    {
        key: "overview",
        path: "/",
        label: "Overview",
        icon: <AppstoreOutlined />,
    },
    {
        key: "forms",
        path: "/forms",
        label: "Forms",
        icon: <FileTextOutlined />,
    },
    {
        key: "roles",
        path: "/roles",
        label: "Roles",
        icon: <TeamOutlined />,
    },
    {
        key: "permissions",
        path: "/permissions",
        label: "Permissions",
        icon: <SafetyCertificateOutlined />,
    },
    {
        key: "settings",
        path: "/settings",
        label: "Settings",
        icon: <SettingOutlined />,
    },
];

const getActiveKey = (pathname) => {
    if (pathname === "/") return "overview";
    return navigation.find(({ path }) => path !== "/" && pathname.startsWith(path))
        ?.key;
};

const getMenuItems = () =>
    navigation.map(({ key, path, label, icon }) => ({
        key,
        icon,
        label: (
            <NavLink to={path} end={path === "/"}>
                {label}
            </NavLink>
        ),
    }));

const NavigationMenu = ({ selectedKey, onNavigate }) => (
    <Menu
        className={styles.menu}
        mode="inline"
        selectedKeys={selectedKey ? [selectedKey] : []}
        items={getMenuItems()}
        onClick={onNavigate}
    />
);

const AppLayout = ({ children }) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { pathname } = useLocation();
    const activeKey = getActiveKey(pathname);

    return (
        <Layout className={styles.root}>
            <Sider
                className={styles.desktopSider}
                width={248}
                theme="light"
                aria-label="Main navigation"
            >
                <NavLink to="/" className={styles.brand}>
                    <span className={styles.brandMark} aria-hidden="true">
                        <AppstoreOutlined />
                    </span>
                    <span className={styles.brandText}>
                        <Typography.Text strong>
                            {config.website.name}
                        </Typography.Text>
                        <Typography.Text type="secondary">
                            Form and access workspace
                        </Typography.Text>
                    </span>
                </NavLink>
                <Typography.Text className={styles.sectionLabel}>
                    WORKSPACE
                </Typography.Text>
                <NavigationMenu selectedKey={activeKey} />
            </Sider>

            <Layout className={styles.mainLayout}>
                <Header className={styles.header}>
                    <div className={styles.headerBrand}>
                        <Button
                            className={styles.mobileMenuButton}
                            type="text"
                            icon={<MenuOutlined />}
                            aria-label="Open navigation menu"
                            onClick={() => setMobileOpen(true)}
                        />
                        <div className={styles.headerTitle}>
                            <Typography.Text strong>
                                {config.website.name}
                            </Typography.Text>
                            <Typography.Text type="secondary">
                                Form builder and role access
                            </Typography.Text>
                        </div>
                    </div>

                    <div className={styles.headerActions}>
                        <ThemeToggle />
                        <Avatar aria-label="Ashish Ranjan">AR</Avatar>
                    </div>
                </Header>

                <Content className={styles.content}>{children}</Content>

                <Footer className={styles.footer}>
                    <Typography.Text type="secondary">
                        © {new Date().getFullYear()} Form &amp; Access Studio.
                        All rights reserved.
                    </Typography.Text>
                    <Typography.Text type="secondary">
                        Built by{" "}
                        <a
                            href={config.developer.links.portfolio}
                            target="_blank"
                            rel="noreferrer noopener"
                        >
                            {config.developer.name}
                        </a>
                    </Typography.Text>
                </Footer>
            </Layout>

            <Drawer
                title={config.website.name}
                placement="left"
                width={280}
                open={mobileOpen}
                onClose={() => setMobileOpen(false)}
                className={styles.mobileDrawer}
            >
                <NavigationMenu
                    selectedKey={activeKey}
                    onNavigate={() => setMobileOpen(false)}
                />
            </Drawer>
        </Layout>
    );
};

export default AppLayout;
