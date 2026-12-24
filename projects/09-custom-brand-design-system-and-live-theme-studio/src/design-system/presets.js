import { DEFAULT_SETTINGS } from "./defaultSettings";

export const BUILT_IN_PRESETS = [
    {
        id: "ar-blue",
        name: "A&R Blue",
        description: "A crisp blue accent with comfortable light surfaces.",
        settings: DEFAULT_SETTINGS,
    },
    {
        id: "ocean",
        name: "Ocean",
        description: "A calm cyan and blue palette for product workspaces.",
        settings: {
            ...DEFAULT_SETTINGS,
            tokens: {
                ...DEFAULT_SETTINGS.tokens,
                colorPrimary: "#0891b2",
                colorInfo: "#0891b2",
                borderRadius: 10,
            },
            components: {
                Button: { borderRadius: 10, controlHeight: 42 },
                Card: { borderRadiusLG: 16 },
            },
        },
    },
    {
        id: "forest",
        name: "Forest",
        description: "A grounded green accent with soft rounded components.",
        settings: {
            ...DEFAULT_SETTINGS,
            tokens: {
                ...DEFAULT_SETTINGS.tokens,
                colorPrimary: "#16845b",
                colorSuccess: "#16845b",
                borderRadius: 12,
            },
            components: {
                Button: { borderRadius: 12, controlHeight: 42 },
                Card: { borderRadiusLG: 18 },
            },
        },
    },
    {
        id: "graphite-dark",
        name: "Graphite Dark",
        description: "A high-contrast dark workspace with a violet accent.",
        settings: {
            ...DEFAULT_SETTINGS,
            mode: "dark",
            density: "compact",
            tokens: {
                ...DEFAULT_SETTINGS.tokens,
                colorPrimary: "#8b7cff",
                colorInfo: "#8b7cff",
                borderRadius: 8,
                controlHeight: 36,
            },
            components: {
                Button: { borderRadius: 8, controlHeight: 36 },
                Card: { borderRadiusLG: 12 },
            },
        },
    },
];
