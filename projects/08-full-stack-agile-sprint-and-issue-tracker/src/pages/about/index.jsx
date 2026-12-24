import { useState } from "react";
import {
    App,
    Button,
    Card,
    Divider,
    Popconfirm,
    Switch,
    Typography,
} from "antd";
import {
    BulbOutlined,
    DatabaseOutlined,
    ExpandOutlined,
    ReloadOutlined,
} from "@ant-design/icons";

import { api } from "../../services/api";
import styles from "./styles.module.css";

const stored = (key, fallback) => {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch {
        return fallback;
    }
};

const SettingRow = ({ icon, title, description, children }) => (
    <div className={styles.row}>
        <span className={styles.settingIcon}>{icon}</span>
        <div className={styles.settingCopy}><strong>{title}</strong><Typography.Text type="secondary">{description}</Typography.Text></div>
        <div className={styles.settingControl}>{children}</div>
    </div>
);

const Settings = () => {
    const { message } = App.useApp();
    const [dark, setDark] = useState(stored("taskflow-theme", "light") === "dark");
    const [compact, setCompact] = useState(stored("taskflow-density", "comfortable") === "compact");
    const [resetting, setResetting] = useState(false);

    const updatePreference = (key, value) => {
        try {
            localStorage.setItem(key, value);
        } catch {
            message.warning("Browser storage is unavailable; this preference may not persist.");
        }
        window.dispatchEvent(new Event("taskflow-settings-change"));
    };

    const resetDemo = async () => {
        setResetting(true);
        try {
            await api.resetDemo();
            message.success("Demo data restored to its original sample state");
        } catch (error) {
            message.error(error.message);
        } finally {
            setResetting(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.heading}>
                <div><Typography.Title level={2}>Settings</Typography.Title><Typography.Paragraph type="secondary">Choose how Taskflow looks and restore the demo workspace.</Typography.Paragraph></div>
            </div>

            <Card title="Appearance" className={styles.card}>
                <SettingRow icon={<BulbOutlined />} title="Dark theme" description="Use a darker surface and text palette.">
                    <Switch checked={dark} checkedChildren="Dark" unCheckedChildren="Light" onChange={(checked) => { setDark(checked); updatePreference("taskflow-theme", checked ? "dark" : "light"); }} />
                </SettingRow>
                <Divider />
                <SettingRow icon={<ExpandOutlined />} title="Compact density" description="Reduce control and table spacing for a denser workspace.">
                    <Switch checked={compact} checkedChildren="Compact" unCheckedChildren="Comfortable" onChange={(checked) => { setCompact(checked); updatePreference("taskflow-density", checked ? "compact" : "comfortable"); }} />
                </SettingRow>
            </Card>

            <Card title="Demo workspace" className={styles.card}>
                <SettingRow icon={<DatabaseOutlined />} title="Restore sample data" description="Reset projects, sprints, issues, comments, and activity to the original demo seed.">
                    <Popconfirm title="Restore demo data?" description="Any changes made in this local demo database will be removed." onConfirm={resetDemo} okText="Restore data" cancelText="Cancel">
                        <Button danger icon={<ReloadOutlined />} loading={resetting}>Reset demo data</Button>
                    </Popconfirm>
                </SettingRow>
            </Card>
            <Typography.Text type="secondary" className={styles.note}>Taskflow uses a local SQLite database and demo team accounts. It does not provide production authentication or send email invitations.</Typography.Text>
        </div>
    );
};

export default Settings;
