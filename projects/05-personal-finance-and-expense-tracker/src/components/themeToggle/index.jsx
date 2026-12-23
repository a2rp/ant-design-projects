import { Switch } from "antd";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import styles from "./styles.module.css";

const ThemeToggle = ({ theme, onThemeChange }) => (
    <Switch
        className={styles.toggle}
        checked={theme === "dark"}
        checkedChildren={<MoonOutlined />}
        unCheckedChildren={<SunOutlined />}
        aria-label="Toggle dark theme"
        title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onChange={(checked) => onThemeChange(checked ? "dark" : "light")}
    />
);

export default ThemeToggle;
