import { useEffect, useState } from "react";
import {
    App,
    Button,
    Card,
    Empty,
    Input,
    Modal,
    Popconfirm,
    Space,
    Tag,
    Typography,
    Upload,
} from "antd";
import {
    CheckOutlined,
    DeleteOutlined,
    DownloadOutlined,
    EditOutlined,
    ExportOutlined,
    ImportOutlined,
    SaveOutlined,
} from "@ant-design/icons";

import PageShell from "../../components/pageShell";
import { useDesignSystem } from "../../design-system/DesignSystemContext";
import { BUILT_IN_PRESETS } from "../../design-system/presets";
import { normalizeSettings } from "../../design-system/normalizeSettings";

import styles from "./styles.module.css";

const STORAGE_KEY = "ar-design-system-presets";

const readSavedPresets = () => {
    try {
        const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
        return Array.isArray(value)
            ? value.filter(
                  (item) =>
                      item &&
                      typeof item.id === "string" &&
                      typeof item.name === "string" &&
                      item.settings &&
                      typeof item.settings === "object",
              )
            : [];
    } catch {
        return [];
    }
};

const createId = () =>
    globalThis.crypto?.randomUUID?.() || `preset-${Date.now()}`;

const downloadPreset = (preset) => {
    const blob = new Blob([JSON.stringify(preset, null, 2)], {
        type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${preset.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`;
    link.click();
    URL.revokeObjectURL(url);
};

const PresetCard = ({ preset, saved = false, onApply, onRename, onDelete }) => (
    <Card
        className={styles.card}
        title={preset.name}
        extra={saved ? <Tag color="blue">Saved here</Tag> : <Tag>Built in</Tag>}
    >
        <div
            className={styles.swatches}
            aria-label={`Primary color ${preset.settings.tokens.colorPrimary}`}
        >
            <span
                className={styles.swatch}
                style={{ backgroundColor: preset.settings.tokens.colorPrimary }}
                title={`Primary ${preset.settings.tokens.colorPrimary}`}
            />
            <span
                className={styles.surfaceSwatch}
                data-mode={preset.settings.mode}
                title={`${preset.settings.mode} theme`}
            />
            <Tag>{preset.settings.density}</Tag>
            <Tag>{preset.settings.mode}</Tag>
        </div>
        <Typography.Paragraph type="secondary">
            {preset.description || "A saved Ant Design theme configuration."}
        </Typography.Paragraph>
        <Space wrap>
            <Button
                type="primary"
                icon={<CheckOutlined />}
                onClick={() => onApply(preset)}
            >
                Apply
            </Button>
            <Button
                icon={<DownloadOutlined />}
                onClick={() => downloadPreset(preset)}
            >
                Export
            </Button>
            {saved && (
                <>
                    <Button
                        icon={<EditOutlined />}
                        aria-label={`Rename ${preset.name}`}
                        onClick={() => onRename(preset)}
                    />
                    <Popconfirm
                        title="Delete this saved preset?"
                        description="This only removes it from this browser."
                        okText="Delete"
                        okButtonProps={{ danger: true }}
                        onConfirm={() => onDelete(preset.id)}
                    >
                        <Button
                            danger
                            icon={<DeleteOutlined />}
                            aria-label={`Delete ${preset.name}`}
                        />
                    </Popconfirm>
                </>
            )}
        </Space>
    </Card>
);

const Presets = () => {
    const { message } = App.useApp();
    const { settings, applySettings } = useDesignSystem();
    const [savedPresets, setSavedPresets] = useState(readSavedPresets);
    const [presetName, setPresetName] = useState("");
    const [editingPreset, setEditingPreset] = useState(null);
    const [editingName, setEditingName] = useState("");

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPresets));
        } catch {
            message.error("Browser storage is unavailable for saved presets.");
        }
    }, [message, savedPresets]);

    const saveCurrent = () => {
        const name = presetName.trim();
        if (!name) {
            message.warning("Enter a name for this preset first.");
            return;
        }

        const preset = {
            id: createId(),
            name,
            description: `Custom ${settings.mode} theme with ${settings.density} density.`,
            settings: JSON.parse(JSON.stringify(settings)),
        };
        setSavedPresets((current) => [preset, ...current]);
        setPresetName("");
        message.success(`${name} saved in this browser.`);
    };

    const applyPreset = (preset) => {
        applySettings(preset.settings);
        message.success(`${preset.name} theme applied.`);
    };

    const renamePreset = () => {
        const name = editingName.trim();
        if (!name || !editingPreset) return;
        setSavedPresets((current) =>
            current.map((preset) =>
                preset.id === editingPreset.id ? { ...preset, name } : preset,
            ),
        );
        message.success("Preset renamed.");
        setEditingPreset(null);
    };

    const importPreset = async ({ file }) => {
        const sourceFile = file.originFileObj;
        if (!sourceFile) return;

        try {
            const imported = JSON.parse(await sourceFile.text());
            if (
                typeof imported.name !== "string" ||
                !imported.settings ||
                typeof imported.settings !== "object" ||
                !imported.settings.tokens ||
                typeof imported.settings.tokens.colorPrimary !== "string"
            ) {
                throw new Error("This JSON is not a valid theme preset.");
            }

            const preset = {
                id: createId(),
                name: imported.name.trim() || "Imported theme",
                description: imported.description || "Imported theme preset.",
                settings: normalizeSettings(imported.settings),
            };
            setSavedPresets((current) => [preset, ...current]);
            message.success(`${preset.name} imported and saved locally.`);
        } catch (error) {
            message.error(error.message || "Could not read that theme file.");
        }
    };

    return (
        <PageShell
            eyebrow="REUSABLE THEMES"
            title="Theme Presets"
            description="Apply a built-in brand direction or keep your own configurations in this browser. Export and import JSON to move a preset between browsers."
        >
            <Card title="Save the current theme" className={styles.saveCard}>
                <Space wrap className={styles.saveControls}>
                    <Input
                        value={presetName}
                        maxLength={48}
                        placeholder="Name this theme preset"
                        aria-label="Preset name"
                        onChange={(event) => setPresetName(event.target.value)}
                        onPressEnter={saveCurrent}
                    />
                    <Button
                        type="primary"
                        icon={<SaveOutlined />}
                        onClick={saveCurrent}
                    >
                        Save current theme
                    </Button>
                    <Upload
                        accept=".json,application/json"
                        showUploadList={false}
                        beforeUpload={() => false}
                        onChange={importPreset}
                    >
                        <Button icon={<ImportOutlined />}>Import JSON</Button>
                    </Upload>
                    <Button
                        icon={<ExportOutlined />}
                        onClick={() =>
                            downloadPreset({
                                name: presetName.trim() || "current-theme",
                                description: "Exported current theme settings.",
                                settings,
                            })
                        }
                    >
                        Export current
                    </Button>
                </Space>
            </Card>

            <Typography.Title level={2} className={styles.sectionTitle}>
                Built-in presets
            </Typography.Title>
            <div className={styles.grid}>
                {BUILT_IN_PRESETS.map((preset) => (
                    <PresetCard
                        key={preset.id}
                        preset={preset}
                        onApply={applyPreset}
                    />
                ))}
            </div>

            <Typography.Title level={2} className={styles.sectionTitle}>
                Saved in this browser
            </Typography.Title>
            {savedPresets.length > 0 ? (
                <div className={styles.grid}>
                    {savedPresets.map((preset) => (
                        <PresetCard
                            key={preset.id}
                            preset={preset}
                            saved
                            onApply={applyPreset}
                            onRename={(item) => {
                                setEditingPreset(item);
                                setEditingName(item.name);
                            }}
                            onDelete={(id) => {
                                setSavedPresets((current) =>
                                    current.filter((item) => item.id !== id),
                                );
                                message.success("Preset deleted from this browser.");
                            }}
                        />
                    ))}
                </div>
            ) : (
                <Card>
                    <Empty description="No custom presets saved yet." />
                </Card>
            )}

            <Modal
                title="Rename preset"
                open={Boolean(editingPreset)}
                okText="Save name"
                onCancel={() => setEditingPreset(null)}
                onOk={renamePreset}
            >
                <Input
                    autoFocus
                    value={editingName}
                    maxLength={48}
                    aria-label="New preset name"
                    onChange={(event) => setEditingName(event.target.value)}
                    onPressEnter={renamePreset}
                />
            </Modal>
        </PageShell>
    );
};

export default Presets;
