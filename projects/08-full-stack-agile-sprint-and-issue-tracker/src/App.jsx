import { useEffect, useMemo, useState } from "react";
import {
    App as AntApp,
    Avatar,
    Breadcrumb,
    Button,
    ConfigProvider,
    Drawer,
    Dropdown,
    FloatButton,
    Layout,
    Menu,
    Modal,
    Input,
    Space,
    Typography,
    Tour,
    Watermark,
    theme as antdTheme,
} from "antd";
import {
    AppstoreOutlined,
    MenuOutlined,
    MoonOutlined,
    ProjectOutlined,
    QuestionCircleOutlined,
    SearchOutlined,
    SettingOutlined,
    SunOutlined,
    TeamOutlined,
} from "@ant-design/icons";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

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
            <NavLink
                to={key}
                end={key === "/"}
                onClick={onNavigate}
                id={key === "/" ? "taskflow-nav-overview" : key === "/projects" ? "taskflow-nav-projects" : undefined}
            >
                {label}
            </NavLink>
        ),
    }));

const App = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [tourOpen, setTourOpen] = useState(false);
    const [commandOpen, setCommandOpen] = useState(false);
    const [commandQuery, setCommandQuery] = useState("");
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

    useEffect(() => {
        const handleShortcut = (event) => {
            if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
                event.preventDefault();
                setCommandOpen(true);
            }
        };
        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, []);

    const commandItems = [
        { label: "Overview", to: "/" },
        { label: "Projects", to: "/projects" },
        { label: "Taskflow backlog", to: "/projects/prj-taskflow/backlog" },
        { label: "Taskflow sprint board", to: "/projects/prj-taskflow/board" },
        { label: "Team", to: "/team" },
        { label: "Settings", to: "/settings" },
    ].filter(({ label }) => label.toLowerCase().includes(commandQuery.toLowerCase()));

    const tourSteps = [
        { target: () => document.getElementById("taskflow-nav-overview"), title: "Workspace overview", description: "Check project health, sprint progress, and recent activity." },
        { target: () => document.getElementById("taskflow-nav-projects"), title: "Projects and work", description: "Open a project backlog or move into its sprint board." },
        { target: () => document.getElementById("taskflow-command"), title: "Quick navigation", description: "Use Ctrl+K or Command+K to jump to a workspace route." },
        { target: () => document.getElementById("taskflow-theme"), title: "Appearance", description: "Switch between light and dark themes at any time." },
    ];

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
            <NavLink to="/" className={styles.brand} aria-label="Taskflow overview" id="taskflow-brand">
                <img src={config.assets.logo} alt="" />
                <span>Taskflow</span>
            </NavLink>
            <Typography.Text className={styles.workspaceLabel}>WORKSPACE</Typography.Text>
            <Menu mode="inline" selectedKeys={[activeKey]} items={menuItems} className={styles.menu} />
            <div className={styles.sidebarBottom}>
                <div className={styles.workspaceCard}>
                    <Avatar className={styles.logoAvatar} size={30} shape="square" src={config.assets.logo} />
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
                                    aria-controls="taskflow-mobile-navigation"
                                    aria-expanded={mobileMenuOpen}
                                    icon={<MenuOutlined />}
                                    onClick={() => setMobileMenuOpen(true)}
                                />
                                <div>
                                    <Typography.Text strong>{config.website.name}</Typography.Text>
                                    <Typography.Text className={styles.headerCaption}>Sprint workspace</Typography.Text>
                                </div>
                            </Space>
                            <Space size={8}>
                                <Button
                                    id="taskflow-command"
                                    aria-label="Open quick navigation"
                                    title="Quick navigation (Ctrl/Command + K)"
                                    icon={<SearchOutlined />}
                                    onClick={() => setCommandOpen(true)}
                                />
                                <Button
                                    aria-label="Start product tour"
                                    title="Product tour"
                                    icon={<QuestionCircleOutlined />}
                                    onClick={() => setTourOpen(true)}
                                />
                                <Button
                                    className={styles.themeButton}
                                    id="taskflow-theme"
                                    aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
                                    title={dark ? "Switch to light theme" : "Switch to dark theme"}
                                    icon={dark ? <SunOutlined /> : <MoonOutlined />}
                                    onClick={() => setDark((value) => !value)}
                                />
                                <Dropdown
                                    placement="bottomRight"
                                    trigger={["click"]}
                                    menu={{ items: [
                                        { key: "team", icon: <TeamOutlined />, label: <NavLink to="/team">Team</NavLink> },
                                        { key: "settings", icon: <SettingOutlined />, label: <NavLink to="/settings">Settings</NavLink> },
                                    ] }}
                                >
                                    <Button type="text" className={styles.profileButton} aria-label="Open account menu">
                                        <Avatar className={styles.logoAvatar} size={34} shape="square" src={config.assets.logo} alt="Ashish Ranjan" />
                                    </Button>
                                </Dropdown>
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
                            <Watermark content="DEMO WORKSPACE" font={{ color: "rgba(37, 99, 235, 0.055)", fontSize: 14 }}>
                                <main className={styles.main}>
                                    <AppRoutes />
                                </main>
                            </Watermark>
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
                    id="taskflow-mobile-navigation"
                    className={styles.mobileDrawer}
                    styles={{ body: { padding: "12px 10px" } }}
                >
                    <Typography.Text className={styles.workspaceLabel}>WORKSPACE</Typography.Text>
                    <Menu mode="inline" selectedKeys={[activeKey]} items={menuItems} />
                </Drawer>

                <Modal
                    title="Quick navigation"
                    open={commandOpen}
                    onCancel={() => { setCommandOpen(false); setCommandQuery(""); }}
                    footer={null}
                    destroyOnHidden
                >
                    <Input
                        autoFocus
                        prefix={<SearchOutlined />}
                        placeholder="Search workspace pages..."
                        value={commandQuery}
                        onChange={(event) => setCommandQuery(event.target.value)}
                        onPressEnter={() => {
                            if (commandItems[0]) navigate(commandItems[0].to);
                            setCommandOpen(false);
                            setCommandQuery("");
                        }}
                    />
                    <Menu
                        className={styles.commandMenu}
                        selectable={false}
                        items={commandItems.map((item) => ({
                            key: item.to,
                            label: <NavLink to={item.to} onClick={() => { setCommandOpen(false); setCommandQuery(""); }}>{item.label}</NavLink>,
                        }))}
                        style={{ marginTop: 12, borderInlineEnd: 0 }}
                    />
                </Modal>

                <Tour
                    open={tourOpen}
                    onClose={() => setTourOpen(false)}
                    onFinish={() => {
                        setTourOpen(false);
                        try { localStorage.setItem("taskflow-tour-complete", "true"); } catch { /* Tour can still be replayed. */ }
                    }}
                    steps={tourSteps}
                />
                <FloatButton.BackTop visibilityHeight={360} style={{ insetInlineEnd: 24, insetBlockEnd: 24 }} />
            </AntApp>
        </ConfigProvider>
    );
};

export default App;
