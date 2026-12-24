import { MoonOutlined, SunOutlined } from "@ant-design/icons";
import { Switch } from "antd";

import { useDesignSystem } from "../../design-system/DesignSystemContext";

import styles from "./styles.module.css";

const ThemeToggle = () => {
    const { settings, setMode } = useDesignSystem();
    const isDark = settings.mode === "dark";

    return (
        <Switch
            className={styles.wrapper}
            checked={isDark}
            checkedChildren={<MoonOutlined aria-hidden="true" />}
            unCheckedChildren={<SunOutlined aria-hidden="true" />}
            aria-label="Dark theme"
            onChange={(checked) => setMode(checked ? "dark" : "light")}
        />
    );
};

export default ThemeToggle;
