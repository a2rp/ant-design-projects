import { useMemo, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Avatar, Button, Drawer, Layout, Menu, Typography } from "antd";
import {
    AppstoreOutlined,
    BarChartOutlined,
    BoxPlotOutlined,
    InboxOutlined,
    MenuOutlined,
    SettingOutlined,
    ShopOutlined,
    ShoppingCartOutlined,
} from "@ant-design/icons";
import ThemeToggle from "./components/themeToggle";
import { config } from "./config";
import { useTheme } from "./context/ThemeContext";
import AppRoutes from "./AppRoutes";
import styles from "./App.module.css";

const iconByPath = {
    "/": <AppstoreOutlined />,
    "/inventory/products": <InboxOutlined />,
    "/inventory/categories": <BoxPlotOutlined />,
    "/inventory/warehouses": <ShopOutlined />,
    "/orders": <ShoppingCartOutlined />,
    "/suppliers": <ShopOutlined />,
    "/reports": <BarChartOutlined />,
    "/settings": <SettingOutlined />,
};

const toMenuItems = (items) => items.map((item) => ({
    key: item.path || item.label,
    icon: iconByPath[item.path],
    label: item.path ? <NavLink to={item.path}>{item.label}</NavLink> : item.label,
    children: item.children ? toMenuItems(item.children) : undefined,
}));

const getNavigationPaths = (items) => items.flatMap((item) => [
    ...(item.path ? [item.path] : []),
    ...(item.children ? getNavigationPaths(item.children) : []),
]);

const getOpenKeysForSelection = (items, selectedKey) => {
    for (const item of items) {
        if (!item.children) continue;

        if (item.children.some((child) => child.path === selectedKey
            || (child.children && getOpenKeysForSelection(child.children, selectedKey).length > 0))) {
            return [item.path || item.label, ...getOpenKeysForSelection(item.children, selectedKey)];
        }
    }

    return [];
};

const App = () => {
    const { pathname } = useLocation();
    const { mode } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuItems = useMemo(() => toMenuItems(config.navigation), []);
    const navigationPaths = useMemo(() => getNavigationPaths(config.navigation), []);
    const selectedKey = navigationPaths
        .filter((path) => pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)))
        .sort((a, b) => b.length - a.length)[0] || "/";
    const openKeys = getOpenKeysForSelection(config.navigation, selectedKey);
    return (
        <Layout className={styles.wrapper}>
            <Layout.Sider className={styles.sider} width={252} breakpoint="lg" collapsedWidth={0} trigger={null} theme={mode}>
                <NavLink to="/" className={styles.brand}>
                    <Avatar shape="square" size={38} src={config.assets.logo} alt="" />
                    <span>{config.website.name}</span>
                </NavLink>
                <Typography.Text className={styles.navLabel}>WORKSPACE</Typography.Text>
                <Menu mode="inline" selectedKeys={[selectedKey]} defaultOpenKeys={openKeys} items={menuItems} />
                <div className={styles.siderFoot}>Northstar Operations · Demo</div>
            </Layout.Sider>
            <Layout className={styles.mainLayout}>
                <Layout.Header className={styles.header}>
                    <div className={styles.headerTitle}>{config.website.name}<span>Operations console</span></div>
                    <div className={styles.headerActions}>
                        <Button
                            className={styles.mobileMenuButton}
                            type="text"
                            icon={<MenuOutlined />}
                            aria-label="Open navigation menu"
                            aria-expanded={mobileMenuOpen}
                            onClick={() => setMobileMenuOpen(true)}
                        />
                        <ThemeToggle />
                        <Avatar shape="square" size={32} src={config.assets.logo} alt={config.developer.name} />
                    </div>
                </Layout.Header>
                <Layout.Content className={styles.content}><AppRoutes /></Layout.Content>
                <Layout.Footer className={styles.footer}>
                    <span>© 2026 Northstar ERP · Demo workspace</span>
                    <span>
                        Built by{" "}
                        <a href={config.developer.links.portfolio} target="_blank" rel="noreferrer">
                            {config.developer.name}
                        </a>
                    </span>
                </Layout.Footer>
            </Layout>
            <Drawer
                title="Workspace navigation"
                placement="left"
                size={280}
                open={mobileMenuOpen}
                onClose={() => setMobileMenuOpen(false)}
            >
                <Typography.Text className={styles.navLabel}>WORKSPACE</Typography.Text>
                <Menu
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    defaultOpenKeys={openKeys}
                    items={menuItems}
                    onClick={() => setMobileMenuOpen(false)}
                />
                <div className={styles.siderFoot}>Northstar Operations · Demo</div>
            </Drawer>
        </Layout>
    );
};

export default App;
