import { theme } from "antd";

const themeConfig = {
    algorithm: theme.defaultAlgorithm,
    token: {
        colorPrimary: "#3659d9",
        colorInfo: "#3659d9",
        colorText: "#17191f",
        colorTextSecondary: "#626773",
        colorBgLayout: "#f6f7f9",
        colorBgContainer: "#ffffff",
        colorBorder: "#e2e5eb",
        borderRadius: 10,
        borderRadiusLG: 16,
        controlHeight: 42,
        fontFamily:
            "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    components: {
        Button: {
            fontWeight: 600,
            controlHeight: 44,
            paddingInline: 20,
        },
        Card: {
            borderRadiusLG: 16,
        },
        Input: {
            controlHeight: 44,
        },
    },
};

export default themeConfig;
