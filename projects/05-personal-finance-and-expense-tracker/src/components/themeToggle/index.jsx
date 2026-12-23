import { Switch } from "antd";
import { MoonOutlined, SunOutlined } from "@ant-design/icons";

const ThemeToggle = ({ theme, onThemeChange }) => (
    <Switch
        checked={theme === "dark"}
        checkedChildren={<MoonOutlined />}
        unCheckedChildren={<SunOutlined />}
        aria-label="Toggle dark theme"
        title={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
        onChange={(checked) => onThemeChange(checked ? "dark" : "light")}
    />
);

export default ThemeToggle;
