import { useEffect, useState } from "react";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";

import styles from "./styles.module.css";

const ThemeToggle = () => {
    const [preference, setPreference] = useState(() => {
        try {
            const savedTheme = localStorage.getItem("website-theme");

            if (savedTheme === "light" || savedTheme === "dark") {
                return savedTheme;
            }
        } catch {
            // Storage may be unavailable.
        }

        return null;
    });

    const [systemTheme, setSystemTheme] = useState(() =>
        window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light",
    );

    const theme = preference || systemTheme;
    const isDark = theme === "dark";

    useEffect(() => {
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

        const handleChange = (event) => {
            setSystemTheme(event.matches ? "dark" : "light");
        };

        mediaQuery.addEventListener("change", handleChange);

        return () => {
            mediaQuery.removeEventListener("change", handleChange);
        };
    }, []);

    useEffect(() => {
        const root = document.documentElement;

        root.dataset.theme = theme;

        const themeColor = getComputedStyle(root)
            .getPropertyValue("--color-background")
            .trim();

        document
            .querySelector('meta[name="theme-color"]')
            ?.setAttribute("content", themeColor);
    }, [theme]);

    const handleToggle = () => {
        const nextTheme = isDark ? "light" : "dark";

        setPreference(nextTheme);

        try {
            localStorage.setItem("website-theme", nextTheme);
        } catch {
            // Theme switching remains available.
        }
    };

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Dark mode"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={`${styles.wrapper} ${isDark ? styles.dark : ""}`}
            data-hover="surface"
            onClick={handleToggle}
        >
            <span className={styles.slider}>
                {isDark ? (
                    <MoonOutlined aria-hidden="true" />
                ) : (
                    <SunOutlined aria-hidden="true" />
                )}
            </span>
        </button>
    );
};

export default ThemeToggle;
