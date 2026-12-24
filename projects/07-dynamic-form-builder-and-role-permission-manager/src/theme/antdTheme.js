import { theme as antdTheme } from "antd";

const sharedTokens = {
    colorPrimary: "#1677ff",
    borderRadius: 8,
    fontFamily:
        'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontSize: 14,
    controlHeight: 38,
};

export const getAntdTheme = (mode) => ({
    algorithm:
        mode === "dark" ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
    components: {
        Switch: {
            trackHeight: 22,
        },
    },
    token: {
        ...sharedTokens,
        ...(mode === "dark"
            ? {
                  colorBgLayout: "#141414",
                  colorBgContainer: "#1f1f1f",
                  colorBorder: "#424242",
                  colorText: "#f0f0f0",
                  colorTextSecondary: "#b3b3b3",
              }
            : {
                  colorBgLayout: "#f5f7fa",
                  colorBgContainer: "#ffffff",
                  colorBorder: "#e5e7eb",
                  colorText: "#1f2937",
                  colorTextSecondary: "#667085",
              }),
    },
});
