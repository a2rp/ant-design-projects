import { useMemo } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Avatar, Layout, Menu, Typography } from "antd";
import {
    AppstoreOutlined,
    BarChartOutlined,
    BoxPlotOutlined,
    InboxOutlined,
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

const App = () => {
    const { pathname } = useLocation();
    const { mode } = useTheme();
    const menuItems = useMemo(() => toMenuItems(config.navigation), []);
    const selectedKey = config.routes.find((route) => route.path === pathname)?.path || "/";
    return (
        <Layout className={styles.wrapper}>
            <Layout.Sider className={styles.sider} width={252} breakpoint="lg" collapsedWidth={0} theme={mode}>
                <NavLink to="/" className={styles.brand}>
                    <Avatar shape="square" size={38} icon={<AppstoreOutlined />} style={{ color: "#fff", background: "#1677ff" }} />
                    <span>{config.website.name}</span>
                </NavLink>
                <Typography.Text className={styles.navLabel}>WORKSPACE</Typography.Text>
                <Menu mode="inline" selectedKeys={[selectedKey]} items={menuItems} />
                <div className={styles.siderFoot}>Northstar Operations · Demo</div>
            </Layout.Sider>
            <Layout className={styles.mainLayout}>
                <Layout.Header className={styles.header}>
                    <div className={styles.headerTitle}>{config.website.name}<span>Operations console</span></div>
                    <div className={styles.headerActions}><ThemeToggle /><Avatar size="small">AR</Avatar></div>
                </Layout.Header>
                <Layout.Content className={styles.content}><AppRoutes /></Layout.Content>
                <Layout.Footer className={styles.footer}>© 2026 Northstar ERP · Demo workspace</Layout.Footer>
            </Layout>
        </Layout>
    );
};

export default App;
