import { useEffect, useMemo, useState } from "react";
import {
    App as AntApp,
    Avatar,
    Breadcrumb,
    Button,
    ConfigProvider,
    Drawer,
    Layout,
    Menu,
    Space,
    Typography,
    theme as antdTheme,
} from "antd";
import {
    AppstoreOutlined,
    MenuOutlined,
    MoonOutlined,
    ProjectOutlined,
    SettingOutlined,
    SunOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import { NavLink, useLocation } from "react-router-dom";

import AppRoutes from "./AppRoutes";
import { config } from "./config";
import styles from "./App.module.css";

const routeMenu = [
    { key: "/", label: "Overview", icon: <AppstoreOutlined /> },
    { key: "/projects", label: "Projects", icon: <ProjectOutlined /> },
    { key: "/team", label: "Team", icon: <TeamOutlined /> },
    { key: "/settings", label: "Settings", icon: <SettingOutlined /> },
];

const getActiveKey = (pathname) => {
    if (pathname.startsWith("/projects/")) return "/projects";
    if (pathname.startsWith("/issues/")) return "/projects";
    return routeMenu.find(({ key }) => key === pathname)?.key || "/";
};

const getPageTitle = (pathname) => {
    if (pathname.endsWith("/backlog")) return "Backlog";
    if (pathname.endsWith("/board")) return "Sprint board";
    if (pathname.startsWith("/issues/")) return "Issue details";
    return routeMenu.find(({ key }) => key === pathname)?.label || "Taskflow";
};

const NavigationItems = ({ onNavigate }) =>
    routeMenu.map(({ key, label, icon }) => ({
        key,
        icon,
        label: (
            <NavLink to={key} end={key === "/"} onClick={onNavigate}>
                {label}
            </NavLink>
        ),
    }));

const App = () => {
    const location = useLocation();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dark, setDark] = useState(() => {
        try {
            return localStorage.getItem("taskflow-theme") === "dark";
        } catch {
            return false;
        }
    });
    const [compact, setCompact] = useState(() => {
        try {
            return localStorage.getItem("taskflow-density") === "compact";
        } catch {
            return false;
        }
    });

    const activeKey = getActiveKey(location.pathname);
    const pageTitle = getPageTitle(location.pathname);
    const menuItems = useMemo(
        () => NavigationItems({ onNavigate: () => setMobileMenuOpen(false) }),
        [],
    );

    useEffect(() => {
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        document.documentElement.style.colorScheme = dark ? "dark" : "light";
        try {
            localStorage.setItem("taskflow-theme", dark ? "dark" : "light");
        } catch {
            // Theme remains available for the current session.
        }
    }, [dark]);

    useEffect(() => {
        document.title = `${pageTitle} | ${config.website.name}`;
    }, [location.pathname, pageTitle]);

    useEffect(() => {
        const syncPreferences = () => {
            try {
                setDark(localStorage.getItem("taskflow-theme") === "dark");
                setCompact(localStorage.getItem("taskflow-density") === "compact");
            } catch {
                setCompact(false);
            }
        };
        window.addEventListener("taskflow-settings-change", syncPreferences);
        return () => window.removeEventListener("taskflow-settings-change", syncPreferences);
    }, []);

    const themeConfig = {
        algorithm: dark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        componentSize: compact ? "small" : "middle",
        token: {
            colorPrimary: "#2563eb",
            colorInfo: "#2563eb",
            borderRadius: 10,
            fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif",
            colorBgLayout: dark ? "#111318" : "#f5f7fa",
            controlHeight: 38,
        },
        components: {
            Layout: { siderBg: dark ? "#17191f" : "#ffffff", headerBg: dark ? "#17191f" : "#ffffff" },
            Menu: { itemBorderRadius: 8, itemSelectedBg: dark ? "#1e3152" : "#eaf1ff" },
            Button: { fontWeight: 600 },
        },
    };

    const sidebar = (
        <>
            <NavLink to="/" className={styles.brand} aria-label="Taskflow overview">
                <img src={config.assets.logo} alt="" />
                <span>Taskflow</span>
            </NavLink>
            <Typography.Text className={styles.workspaceLabel}>WORKSPACE</Typography.Text>
            <Menu mode="inline" selectedKeys={[activeKey]} items={menuItems} className={styles.menu} />
            <div className={styles.sidebarBottom}>
                <div className={styles.workspaceCard}>
                    <Avatar size={30} src={config.assets.logo} />
                    <span>
                        <strong>Northstar Studio</strong>
                        <small>Demo workspace</small>
                    </span>
                </div>
            </div>
        </>
    );

    return (
        <ConfigProvider theme={themeConfig}>
            <AntApp>
                <Layout className={styles.app} hasSider>
                    <Layout.Sider width={252} className={styles.sider} theme={dark ? "dark" : "light"}>
                        {sidebar}
                    </Layout.Sider>

                    <Layout className={styles.workspace}>
                        <Layout.Header className={styles.header}>
                            <Space size={12} className={styles.headerStart}>
                                <Button
                                    className={styles.mobileMenuButton}
                                    aria-label="Open navigation menu"
                                    icon={<MenuOutlined />}
                                    onClick={() => setMobileMenuOpen(true)}
                                />
                                <div>
                                    <Typography.Text strong>{config.website.name}</Typography.Text>
                                    <Typography.Text className={styles.headerCaption}>Sprint workspace</Typography.Text>
                                </div>
                            </Space>
                            <Space size={12}>
                                <Button
                                    className={styles.themeButton}
                                    aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
                                    title={dark ? "Switch to light theme" : "Switch to dark theme"}
                                    icon={dark ? <SunOutlined /> : <MoonOutlined />}
                                    onClick={() => setDark((value) => !value)}
                                />
                                <Avatar size={34} src={config.assets.logo} alt="Ashish Ranjan" />
                            </Space>
                        </Layout.Header>

                        <Layout.Content className={styles.content}>
                            <Breadcrumb
                                className={styles.breadcrumb}
                                items={[
                                    { title: <NavLink to="/">Workspace</NavLink> },
                                    { title: pageTitle },
                                ]}
                            />
                            <main className={styles.main}>
                                <AppRoutes />
                            </main>
                            <footer className={styles.footer}>
                                <Typography.Text type="secondary">
                                    © {new Date().getFullYear()} Taskflow. All rights reserved.
                                </Typography.Text>
                                <Typography.Text type="secondary">
                                    Built by{" "}
                                    <a href={config.developer.links.portfolio} target="_blank" rel="noreferrer">
                                        Ashish Ranjan
                                    </a>
                                </Typography.Text>
                            </footer>
                        </Layout.Content>
                    </Layout>
                </Layout>

                <Drawer
                    title={
                        <NavLink to="/" className={styles.drawerBrand} onClick={() => setMobileMenuOpen(false)}>
                            <img src={config.assets.logo} alt="" /> Taskflow
                        </NavLink>
                    }
                    placement="left"
                    width={280}
                    open={mobileMenuOpen}
                    onClose={() => setMobileMenuOpen(false)}
                    className={styles.mobileDrawer}
                    styles={{ body: { padding: "12px 10px" } }}
                >
                    <Typography.Text className={styles.workspaceLabel}>WORKSPACE</Typography.Text>
                    <Menu mode="inline" selectedKeys={[activeKey]} items={menuItems} />
                </Drawer>
            </AntApp>
        </ConfigProvider>
    );
};

export default App;
