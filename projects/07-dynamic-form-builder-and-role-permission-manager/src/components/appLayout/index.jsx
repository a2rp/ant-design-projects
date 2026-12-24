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

const icons = {
    overview: <AppstoreOutlined />,
    forms: <FileTextOutlined />,
    roles: <TeamOutlined />,
    permissions: <SafetyCertificateOutlined />,
    settings: <SettingOutlined />,
};

const getActiveKey = (pathname) => {
    if (pathname === "/") return "overview";
    return config.navigation.find(
        ({ path }) => path !== "/" && pathname.startsWith(path),
    )?.path;
};

const getMenuItems = () =>
    config.navigation.map(({ path, label, icon }) => ({
        key: path,
        icon: icons[icon],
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
    const activePath = getActiveKey(pathname);

    return (
        <Layout className={styles.root}>
            <Sider
                className={styles.desktopSider}
                width={248}
                theme="light"
                aria-label="Main navigation"
            >
                <NavLink to="/" className={styles.brand}>
                    <Avatar
                        shape="square"
                        size={40}
                        src={config.assets.logo}
                        alt=""
                    />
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
                <NavigationMenu selectedKey={activePath} />
            </Sider>

            <Layout className={styles.mainLayout}>
                <Header className={styles.header}>
                    <div className={styles.headerBrand}>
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
                        <span className={styles.desktopThemeToggle}>
                            <ThemeToggle />
                        </span>
                        <Button
                            className={styles.mobileMenuButton}
                            type="text"
                            icon={<MenuOutlined />}
                            aria-label="Open navigation menu"
                            onClick={() => setMobileOpen(true)}
                        />
                        <Avatar
                            shape="square"
                            size={32}
                            src={config.assets.logo}
                            alt={config.developer.name}
                        />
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
                <div className={styles.drawerTheme}>
                    <Typography.Text strong>Appearance</Typography.Text>
                    <ThemeToggle />
                </div>
                <NavigationMenu
                    selectedKey={activePath}
                    onNavigate={() => setMobileOpen(false)}
                />
            </Drawer>
        </Layout>
    );
};

export default AppLayout;
