import { createContext, useContext, useEffect, useState } from "react";

const THEME_STORAGE_KEY = "ant-design-showcase-theme";
const VALID_THEMES = ["light", "dark", "high-contrast"];
const ThemeContext = createContext(null);

const getSavedTheme = () => {
    if (typeof window === "undefined") return "light";

    try {
        const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
        return VALID_THEMES.includes(savedTheme) ? savedTheme : "light";
    } catch {
        return "light";
    }
};

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(getSavedTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;

        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            // The selected theme still works for this visit when storage is unavailable.
        }
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider.");
    }

    return context;
};

export { VALID_THEMES };
