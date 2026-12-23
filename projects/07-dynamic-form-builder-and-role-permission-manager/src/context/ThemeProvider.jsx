import { useEffect, useMemo, useState } from "react";
import { App as AntdApp, ConfigProvider } from "antd";

import { getAntdTheme } from "../theme/antdTheme";
import { ThemeContext } from "./themeContext";

const STORAGE_KEY = "form-access-studio-theme";

const getInitialTheme = () => {
    try {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }
    } catch {
        // Continue with the system preference when storage is unavailable.
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
};

const ThemeProvider = ({ children }) => {
    const [mode, setMode] = useState(getInitialTheme);

    useEffect(() => {
        const root = document.documentElement;

        root.dataset.theme = mode;

        const themeColor = getComputedStyle(root)
            .getPropertyValue("--color-background")
            .trim();

        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", themeColor);

        try {
            localStorage.setItem(STORAGE_KEY, mode);
        } catch {
            // The theme still works for the current session.
        }
    }, [mode]);

    const value = useMemo(
        () => ({
            mode,
            setMode,
            toggleMode: () =>
                setMode((current) => (current === "dark" ? "light" : "dark")),
        }),
        [mode],
    );

    return (
        <ThemeContext.Provider value={value}>
            <ConfigProvider theme={getAntdTheme(mode)}>
                <AntdApp>{children}</AntdApp>
            </ConfigProvider>
        </ThemeContext.Provider>
    );
};

export default ThemeProvider;
