import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { useTheme } from "../../context/ThemeContext";

import styles from "./styles.module.css";

const ThemeToggle = () => {
    const { mode, toggleTheme } = useTheme();
    const isDark = mode === "dark";

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label="Dark mode"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={`${styles.wrapper} ${isDark ? styles.dark : ""}`}
            data-hover="surface"
            onClick={toggleTheme}
        >
            <span className={styles.slider}>
                {isDark ? <MoonOutlined aria-hidden="true" /> : <SunOutlined aria-hidden="true" />}
            </span>
        </button>
    );
};

export default ThemeToggle;
