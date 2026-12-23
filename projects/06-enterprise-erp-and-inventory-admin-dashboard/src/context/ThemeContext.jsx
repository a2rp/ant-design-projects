import { createContext, useContext, useEffect, useMemo, useState } from "react";

const ThemeContext = createContext(null);

const readTheme = () => {
    try {
        return localStorage.getItem("northstar-theme") === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
};

export function ThemeProvider({ children }) {
    const [mode, setMode] = useState(readTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = mode;
        document.querySelector('meta[name="theme-color"]')?.setAttribute(
            "content",
            mode === "dark" ? "#101216" : "#f5f7fa",
        );
        try {
            localStorage.setItem("northstar-theme", mode);
        } catch {
            // The selected theme still applies for this session.
        }
    }, [mode]);

    const value = useMemo(() => ({
        mode,
        toggleTheme: () => setMode((current) => current === "dark" ? "light" : "dark"),
    }), [mode]);

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTheme() {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used inside ThemeProvider");
    return context;
}
