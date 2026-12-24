import { DEFAULT_SETTINGS } from "./defaultSettings.js";

const isRecord = (value) =>
    value !== null && typeof value === "object" && !Array.isArray(value);

const clampNumber = (value, fallback, min, max) => {
    const number = Number(value);
    return Number.isFinite(number)
        ? Math.min(max, Math.max(min, number))
        : fallback;
};

const normalizeColor = (value, fallback) =>
    typeof value === "string" && /^#(?:[\da-f]{3}|[\da-f]{4}|[\da-f]{6}|[\da-f]{8})$/i.test(value)
        ? value.toLowerCase()
        : fallback;

const fontFamilies = [
    DEFAULT_SETTINGS.tokens.fontFamily,
    'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    'Georgia, "Times New Roman", serif',
];

export const normalizeSettings = (input) => {
    const source = isRecord(input) ? input : {};
    const tokens = isRecord(source.tokens) ? source.tokens : {};
    const components = isRecord(source.components) ? source.components : {};
    const button = isRecord(components.Button) ? components.Button : {};
    const card = isRecord(components.Card) ? components.Card : {};

    const borderRadius = clampNumber(
        tokens.borderRadius,
        DEFAULT_SETTINGS.tokens.borderRadius,
        0,
        24,
    );
    const controlHeight = clampNumber(
        tokens.controlHeight,
        DEFAULT_SETTINGS.tokens.controlHeight,
        28,
        56,
    );
    const fontFamily = fontFamilies.includes(tokens.fontFamily)
        ? tokens.fontFamily
        : DEFAULT_SETTINGS.tokens.fontFamily;

    return {
        mode: source.mode === "dark" ? "dark" : "light",
        density: source.density === "compact" ? "compact" : "comfortable",
        tokens: {
            ...DEFAULT_SETTINGS.tokens,
            colorPrimary: normalizeColor(
                tokens.colorPrimary,
                DEFAULT_SETTINGS.tokens.colorPrimary,
            ),
            colorSuccess: normalizeColor(
                tokens.colorSuccess,
                DEFAULT_SETTINGS.tokens.colorSuccess,
            ),
            colorWarning: normalizeColor(
                tokens.colorWarning,
                DEFAULT_SETTINGS.tokens.colorWarning,
            ),
            colorError: normalizeColor(
                tokens.colorError,
                DEFAULT_SETTINGS.tokens.colorError,
            ),
            colorInfo: normalizeColor(
                tokens.colorInfo,
                DEFAULT_SETTINGS.tokens.colorInfo,
            ),
            borderRadius,
            controlHeight,
            fontFamily,
        },
        components: {
            Button: {
                borderRadius: clampNumber(
                    button.borderRadius,
                    DEFAULT_SETTINGS.components.Button.borderRadius,
                    0,
                    24,
                ),
                controlHeight: clampNumber(
                    button.controlHeight,
                    DEFAULT_SETTINGS.components.Button.controlHeight,
                    28,
                    56,
                ),
            },
            Card: {
                borderRadiusLG: clampNumber(
                    card.borderRadiusLG,
                    DEFAULT_SETTINGS.components.Card.borderRadiusLG,
                    0,
                    32,
                ),
            },
        },
    };
};
