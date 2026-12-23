import { theme } from "antd";

const brandTokens = {
    colorPrimary: "#1677ff",
    colorInfo: "#1677ff",
    borderRadius: 8,
    fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    controlHeight: 38,
};

export const getAntTheme = (mode) => ({
    algorithm: mode === "dark" ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
        ...brandTokens,
        colorBgLayout: mode === "dark" ? "#101216" : "#f5f7fa",
        colorBgContainer: mode === "dark" ? "#191c22" : "#ffffff",
        colorText: mode === "dark" ? "#e8eaee" : "#20242c",
    },
    components: {
        Layout: { headerBg: mode === "dark" ? "#191c22" : "#ffffff" },
        Table: { headerBg: mode === "dark" ? "#22262e" : "#f5f7fa" },
    },
});
