import { useMemo } from "react";
import {
    App,
    Button,
    Card,
    ColorPicker,
    Divider,
    Form,
    Input,
    InputNumber,
    Select,
    Segmented,
    Slider,
    Space,
    Switch,
    Tag,
    Typography,
    Alert,
} from "antd";
import { CopyOutlined, ReloadOutlined } from "@ant-design/icons";

import PageShell from "../../components/pageShell";
import { useDesignSystem } from "../../design-system/DesignSystemContext";

import styles from "./styles.module.css";

const fontOptions = [
    {
        label: "Inter",
        value: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    {
        label: "System UI",
        value: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    },
    {
        label: "Georgia",
        value: 'Georgia, "Times New Roman", serif',
    },
];

const ThemeStudio = () => {
    const { message } = App.useApp();
    const {
        settings,
        setMode,
        setDensity,
        updateTokens,
        updateComponentTokens,
        resetSettings,
    } = useDesignSystem();

    const exportValue = useMemo(
        () => JSON.stringify(settings, null, 2),
        [settings],
    );

    const copyTheme = async () => {
        try {
            await navigator.clipboard.writeText(exportValue);
            message.success("Theme JSON copied to clipboard.");
        } catch {
            message.error("Clipboard access is unavailable in this browser.");
        }
    };

    return (
        <PageShell
            eyebrow="LIVE EDITOR"
            title="Theme Studio"
            description="Tune seed and component tokens, switch theme algorithms, and see the full interface update as you work."
        >
            <div className={styles.layout}>
                <Card title="Theme controls" className={styles.controls}>
                    <Form layout="vertical">
                        <Form.Item label="Color algorithm">
                            <Segmented
                                block
                                value={settings.mode}
                                options={[
                                    { label: "Light", value: "light" },
                                    { label: "Dark", value: "dark" },
                                ]}
                                onChange={setMode}
                            />
                        </Form.Item>

                        <Form.Item label="UI density">
                            <Segmented
                                block
                                value={settings.density}
                                options={[
                                    { label: "Comfortable", value: "comfortable" },
                                    { label: "Compact", value: "compact" },
                                ]}
                                onChange={setDensity}
                            />
                        </Form.Item>

                        <Form.Item label="Primary brand color">
                            <ColorPicker
                                value={settings.tokens.colorPrimary}
                                showText
                                format="hex"
                                onChangeComplete={(color) =>
                                    updateTokens({
                                        colorPrimary: color.toHexString(),
                                    })
                                }
                            />
                        </Form.Item>

                        <Form.Item label="Border radius">
                            <Slider
                                min={0}
                                max={24}
                                value={settings.tokens.borderRadius}
                                tooltip={{ formatter: (value) => `${value}px` }}
                                onChange={(borderRadius) =>
                                    updateTokens({ borderRadius })
                                }
                            />
                        </Form.Item>

                        <Form.Item label="Control height">
                            <InputNumber
                                min={28}
                                max={56}
                                step={2}
                                addonAfter="px"
                                value={settings.tokens.controlHeight}
                                onChange={(controlHeight) => {
                                    if (controlHeight !== null) {
                                        updateTokens({ controlHeight });
                                    }
                                }}
                            />
                        </Form.Item>

                        <Form.Item label="Font family">
                            <Select
                                value={settings.tokens.fontFamily}
                                options={fontOptions}
                                onChange={(fontFamily) =>
                                    updateTokens({ fontFamily })
                                }
                            />
                        </Form.Item>

                        <Form.Item label="Button corner radius">
                            <InputNumber
                                min={0}
                                max={24}
                                addonAfter="px"
                                value={settings.components.Button.borderRadius}
                                onChange={(borderRadius) => {
                                    if (borderRadius !== null) {
                                        updateComponentTokens("Button", {
                                            borderRadius,
                                        });
                                    }
                                }}
                            />
                        </Form.Item>
                    </Form>

                    <Divider />

                    <Space wrap>
                        <Button
                            icon={<CopyOutlined />}
                            onClick={copyTheme}
                        >
                            Copy theme JSON
                        </Button>
                        <Button
                            icon={<ReloadOutlined />}
                            onClick={() => {
                                resetSettings();
                                message.success("Theme reset to defaults.");
                            }}
                        >
                            Reset
                        </Button>
                    </Space>
                </Card>

                <Card
                    title="Live component preview"
                    extra={<Tag color="blue">Updates live</Tag>}
                    className={styles.preview}
                >
                    <Typography.Title level={3}>
                        Make the interface yours
                    </Typography.Title>
                    <Typography.Paragraph type="secondary">
                        Seed tokens shape the shared language of this interface.
                        Component tokens let you make focused refinements while
                        keeping the rest of the system consistent.
                    </Typography.Paragraph>

                    <Space wrap className={styles.actions}>
                        <Button type="primary">Primary action</Button>
                        <Button>Secondary action</Button>
                        <Button type="dashed">Dashed action</Button>
                        <Button type="link">Text action</Button>
                    </Space>

                    <div className={styles.formPreview}>
                        <Form layout="vertical">
                            <Form.Item label="Workspace name">
                                <Input placeholder="Northstar Studio" />
                            </Form.Item>
                            <Form.Item label="Workspace visibility">
                                <Select
                                    defaultValue="private"
                                    options={[
                                        { label: "Private", value: "private" },
                                        { label: "Team", value: "team" },
                                        { label: "Public", value: "public" },
                                    ]}
                                />
                            </Form.Item>
                            <Form.Item label="Allow team previews">
                                <Switch defaultChecked />
                            </Form.Item>
                        </Form>
                    </div>

                    <Alert
                        showIcon
                        type="success"
                        message="Your changes are saved in this browser."
                        description="Theme settings stay local to this browser and can be reset at any time."
                    />
                </Card>
            </div>
        </PageShell>
    );
};

export default ThemeStudio;
