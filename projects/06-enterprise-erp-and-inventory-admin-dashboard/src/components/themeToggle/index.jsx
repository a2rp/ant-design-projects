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
            aria-label="Dark theme"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={`${styles.track} ${isDark ? styles.dark : ""}`}
            onClick={toggleTheme}
        >
            <span className={styles.icon} aria-hidden="true">
                {isDark ? <MoonOutlined /> : <SunOutlined />}
            </span>
            <span className={styles.thumb} aria-hidden="true" />
        </button>
    );
};

export default ThemeToggle;
