import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Switch } from "antd";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = () => {
    const { mode, toggleTheme } = useTheme();
    const isDark = mode === "dark";

    return (
        <Switch
            checked={isDark}
            checkedChildren={<MoonOutlined />}
            unCheckedChildren={<SunOutlined />}
            aria-label="Dark theme"
            title={isDark ? "Switch to light theme" : "Switch to dark theme"}
            onChange={toggleTheme}
        />
    );
};

export default ThemeToggle;
