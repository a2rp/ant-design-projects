import { theme } from "antd";

const themeConfig = {
    algorithm: theme.defaultAlgorithm,
    token: {
        colorPrimary: "#3157d5",
        colorInfo: "#3157d5",
        colorSuccess: "#16835d",
        colorWarning: "#bb7417",
        colorError: "#c43f42",
        colorText: "#20242b",
        colorTextSecondary: "#68707c",
        colorBorder: "#dfe3e8",
        colorBgLayout: "#f5f6f8",
        colorBgContainer: "#ffffff",
        borderRadius: 10,
        controlHeight: 42,
        fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        fontSize: 14,
    },
    components: {
        Button: { fontWeight: 600 },
        Card: { borderRadiusLG: 16 },
        Form: { itemMarginBottom: 18 },
    },
};

export default themeConfig;
