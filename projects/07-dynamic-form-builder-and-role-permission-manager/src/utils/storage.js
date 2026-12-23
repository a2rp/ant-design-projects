export const DATA_STORAGE_KEY = "form-access-studio-demo-data";

export const createId = (prefix) => {
    const id = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    return `${prefix}-${id}`;
};

export const cloneData = (value) => JSON.parse(JSON.stringify(value));

export const readStoredData = () => {
    try {
        const stored = localStorage.getItem(DATA_STORAGE_KEY);
        if (!stored) return null;

        const parsed = JSON.parse(stored);

        if (
            parsed?.version !== 1 ||
            !Array.isArray(parsed.forms) ||
            !Array.isArray(parsed.roles) ||
            !Array.isArray(parsed.permissionGroups) ||
            !Array.isArray(parsed.activity)
        ) {
            return null;
        }

        return parsed;
    } catch {
        return null;
    }
};

export const writeStoredData = (data) => {
    try {
        localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(data));
        return true;
    } catch {
        return false;
    }
};
