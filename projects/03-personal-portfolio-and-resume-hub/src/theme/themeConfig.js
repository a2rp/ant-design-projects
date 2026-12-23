import { theme } from "antd";

const themeConfig = (isDark) => ({
    algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
        colorPrimary: isDark ? "#f07b55" : "#bd4e2e",
        colorInfo: isDark ? "#f07b55" : "#bd4e2e",
        borderRadius: 12,
        borderRadiusLG: 20,
        fontFamily: '"DM Sans", sans-serif',
        controlHeight: 42,
    },
    components: {
        Button: {
            fontWeight: 600,
            primaryShadow: "none",
        },
        Card: {
            borderRadiusLG: 20,
        },
    },
});

export default themeConfig;
