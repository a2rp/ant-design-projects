import { useEffect, useState } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import ThemeContext from "../../context/themeContext.js";

const THEME_STORAGE_KEY = "ant-design-only-complete-project-theme";
const VALID_THEMES = ["light", "dark"];

const getSavedTheme = () => {
    if (typeof window === "undefined") {
        return "light";
    }

    try {
        const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);

        return VALID_THEMES.includes(savedTheme) ? savedTheme : "light";
    } catch {
        return "light";
    }
};

const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(getSavedTheme);
    const isDarkTheme = theme === "dark";

    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // The selected theme remains available for this visit without storage.
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            <ConfigProvider
                theme={{
                    algorithm: isDarkTheme
                        ? antdTheme.darkAlgorithm
                        : antdTheme.defaultAlgorithm,
                    token: {
                        colorPrimary: isDarkTheme ? "#e5e5e5" : "#242424",
                        colorBgBase: isDarkTheme ? "#0b0b0c" : "#f7f7f6",
                        colorBgContainer: isDarkTheme ? "#141415" : "#ffffff",
                        colorBorder: isDarkTheme ? "#2c2c2e" : "#dddddb",
                        colorText: isDarkTheme ? "#f5f5f5" : "#171717",
                        colorTextSecondary: isDarkTheme ? "#a1a1a1" : "#666666",
                        borderRadius: 8,
                        fontFamily:
                            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    },
                }}
            >
                {children}
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
