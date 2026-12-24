import { useEffect, useMemo, useState } from "react";
import { App as AntdApp, ConfigProvider, theme as antdTheme } from "antd";

import { DesignSystemContext } from "./DesignSystemContext";
import { DEFAULT_SETTINGS } from "./defaultSettings";

const STORAGE_KEY = "ar-design-system-settings";

const readSavedSettings = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) return DEFAULT_SETTINGS;

        const parsed = JSON.parse(stored);
        return {
            ...DEFAULT_SETTINGS,
            ...parsed,
            tokens: { ...DEFAULT_SETTINGS.tokens, ...parsed.tokens },
            components: { ...DEFAULT_SETTINGS.components, ...parsed.components },
        };
    } catch {
        return DEFAULT_SETTINGS;
    }
};

export const DesignSystemProvider = ({ children }) => {
    const [settings, setSettings] = useState(readSavedSettings);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch {
            // Theme editing remains available when browser storage is blocked.
        }
    }, [settings]);

    const setMode = (mode) =>
        setSettings((current) => ({ ...current, mode }));

    const setDensity = (density) =>
        setSettings((current) => ({ ...current, density }));

    const updateTokens = (tokens) =>
        setSettings((current) => ({
            ...current,
            tokens: { ...current.tokens, ...tokens },
        }));

    const updateComponentTokens = (component, tokens) =>
        setSettings((current) => ({
            ...current,
            components: {
                ...current.components,
                [component]: {
                    ...(current.components[component] || {}),
                    ...tokens,
                },
            },
        }));

    const applySettings = (nextSettings) =>
        setSettings({
            ...DEFAULT_SETTINGS,
            ...nextSettings,
            tokens: { ...DEFAULT_SETTINGS.tokens, ...nextSettings.tokens },
            components: {
                ...DEFAULT_SETTINGS.components,
                ...nextSettings.components,
            },
        });

    const resetSettings = () => setSettings(DEFAULT_SETTINGS);

    const antdConfig = useMemo(
        () => ({
            algorithm: [
                settings.mode === "dark"
                    ? antdTheme.darkAlgorithm
                    : antdTheme.defaultAlgorithm,
                ...(settings.density === "compact"
                    ? [antdTheme.compactAlgorithm]
                    : []),
            ],
            token: settings.tokens,
            components: settings.components,
        }),
        [settings],
    );

    const computedTokens = useMemo(
        () => antdTheme.getDesignToken(antdConfig),
        [antdConfig],
    );

    useEffect(() => {
        const root = document.documentElement;
        const cssTokens = {
            "--color-primary": computedTokens.colorPrimary,
            "--color-secondary": computedTokens.colorTextSecondary,
            "--color-background": computedTokens.colorBgContainer,
            "--color-surface": computedTokens.colorBgLayout,
            "--color-text": computedTokens.colorText,
            "--color-text-muted": computedTokens.colorTextSecondary,
            "--color-border": computedTokens.colorBorderSecondary,
            "--color-on-primary": computedTokens.colorTextLightSolid,
            "--radius-sm": `${computedTokens.borderRadiusSM}px`,
            "--radius-md": `${computedTokens.borderRadius}px`,
            "--radius-lg": `${computedTokens.borderRadiusLG}px`,
            "--font-family": computedTokens.fontFamily,
        };

        root.dataset.theme = settings.mode;
        Object.entries(cssTokens).forEach(([name, value]) => {
            if (value) root.style.setProperty(name, value);
        });
    }, [computedTokens, settings.mode]);

    const contextValue = useMemo(
        () => ({
            settings,
            setMode,
            setDensity,
            updateTokens,
            updateComponentTokens,
            applySettings,
            resetSettings,
            defaultSettings: DEFAULT_SETTINGS,
        }),
        [settings],
    );

    return (
        <ConfigProvider theme={antdConfig}>
            <AntdApp>
                <DesignSystemContext.Provider value={contextValue}>
                    {children}
                </DesignSystemContext.Provider>
            </AntdApp>
        </ConfigProvider>
    );
};
