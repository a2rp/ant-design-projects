import {
    App as AntdApp,
    Button,
    Card,
    Descriptions,
    Popconfirm,
    Switch,
    Typography,
} from "antd";
import { DatabaseOutlined, MoonOutlined, ReloadOutlined } from "@ant-design/icons";

import { useAppData } from "../../context/appDataContext";
import { useTheme } from "../../context/themeContext";
import styles from "./styles.module.css";

const Settings = () => {
    const { message } = AntdApp.useApp();
    const { mode, toggleMode } = useTheme();
    const { forms, roles, permissionGroups, resetDemoData } = useAppData();
    const permissionCount = permissionGroups.reduce(
        (total, group) => total + group.children.length,
        0,
    );

    const handleReset = () => {
        resetDemoData();
        message.success("The original sample workspace has been restored.");
    };

    return (
        <div className={styles.page}>
            <div className={styles.pageHeading}>
                <div>
                    <Typography.Title level={2}>Settings</Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Adjust the appearance and manage this browser's demo data.
                    </Typography.Paragraph>
                </div>
            </div>

            <Card title="Appearance" className={styles.card}>
                <div className={styles.settingRow}>
                    <div className={styles.settingLabel}>
                        <MoonOutlined />
                        <div>
                            <Typography.Text strong>Dark theme</Typography.Text>
                            <Typography.Text type="secondary">
                                Theme preference is saved in this browser.
                            </Typography.Text>
                        </div>
                    </div>
                    <Switch
                        checked={mode === "dark"}
                        checkedChildren="Dark"
                        unCheckedChildren="Light"
                        aria-label="Dark theme"
                        onChange={toggleMode}
                    />
                </div>
            </Card>

            <Card title="Demo data" className={styles.card}>
                <div className={styles.dataHeading}>
                    <div className={styles.settingLabel}>
                        <DatabaseOutlined />
                        <div>
                            <Typography.Text strong>Workspace stored locally</Typography.Text>
                            <Typography.Text type="secondary">
                                Changes are private to this browser and are not sent to a server.
                            </Typography.Text>
                        </div>
                    </div>
                </div>
                <Descriptions
                    bordered
                    size="small"
                    column={{ xs: 1, sm: 3 }}
                    className={styles.summary}
                >
                    <Descriptions.Item label="Forms">{forms.length}</Descriptions.Item>
                    <Descriptions.Item label="Roles">{roles.length}</Descriptions.Item>
                    <Descriptions.Item label="Available permissions">
                        {permissionCount}
                    </Descriptions.Item>
                </Descriptions>
                <Popconfirm
                    title="Restore the original demo data?"
                    description="Your forms, roles, assignments, and activity changes in this browser will be replaced with the sample workspace."
                    okText="Restore data"
                    okButtonProps={{ danger: true }}
                    icon={<ReloadOutlined />}
                    onConfirm={handleReset}
                >
                    <Button danger icon={<ReloadOutlined />}>
                        Reset demo data
                    </Button>
                </Popconfirm>
            </Card>
        </div>
    );
};

export default Settings;
