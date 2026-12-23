import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Switch } from "antd";

import { useTheme } from "../../context/themeContext";
import styles from "./styles.module.css";

const ThemeToggle = () => {
    const { mode, toggleMode } = useTheme();
    const isDark = mode === "dark";

    return (
        <Switch
            className={`${styles.wrapper} ${isDark ? styles.dark : ""}`}
            checked={isDark}
            checkedChildren={<MoonOutlined />}
            unCheckedChildren={<SunOutlined />}
            aria-label="Dark theme"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onChange={toggleMode}
        />
    );
};

export default ThemeToggle;
