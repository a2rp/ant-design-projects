import { theme } from "antd";

export const createAntDesignTheme = (mode) => ({
    algorithm:
        mode === "dark"
            ? theme.darkAlgorithm
            : theme.defaultAlgorithm,
    token: {
        colorPrimary: mode === "dark" ? "#e8eaed" : "#202124",
        colorInfo: mode === "dark" ? "#e8eaed" : "#202124",
        borderRadius: 10,
        fontFamily: 'Inter, "Segoe UI", sans-serif',
        fontSize: 14,
        controlHeight: 40,
    },
    components: {
        Button: mode === "dark" ? { primaryColor: "#111318" } : {},
        Layout: {
            headerBg: "transparent",
            bodyBg: "transparent",
            footerBg: "transparent",
            siderBg: "transparent",
        },
        Card: {
            borderRadiusLG: 14,
        },
        Table: {
            headerBorderRadius: 10,
        },
    },
});
