import { createContext, useContext, useMemo, useState } from "react";
import { initialData } from "../data/seedData";

const ErpDataContext = createContext(null);
const STORAGE_KEY = "northstar-erp-data-v1";

const readData = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? { ...initialData, ...JSON.parse(saved) } : initialData;
    } catch {
        return initialData;
    }
};

export function ErpDataProvider({ children }) {
    const [data, setData] = useState(readData);

    const updateData = (change) => {
        setData((current) => {
            const next = change(current);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
            } catch {
                // Keep the current session usable if storage is unavailable.
            }
            return next;
        });
    };

    const actions = useMemo(() => ({
        addProduct: (product) => updateData((current) => ({ ...current, products: [product, ...current.products] })),
        updateProduct: (id, changes) => updateData((current) => ({ ...current, products: current.products.map((item) => item.id === id ? { ...item, ...changes } : item) })),
        adjustStock: (id, amount) => updateData((current) => ({ ...current, products: current.products.map((item) => item.id === id ? { ...item, stock: Math.max(0, item.stock + amount) } : item) })),
        addCategory: (category) => updateData((current) => ({ ...current, categories: [...current.categories, category] })),
        addOrder: (order) => updateData((current) => ({ ...current, orders: [order, ...current.orders] })),
        updateOrder: (id, changes) => updateData((current) => ({ ...current, orders: current.orders.map((item) => item.id === id ? { ...item, ...changes } : item) })),
        resetDemo: () => {
            try { localStorage.removeItem(STORAGE_KEY); } catch { /* Ignore blocked storage. */ }
            setData(initialData);
        },
    }), []);

    const value = useMemo(() => ({ ...data, ...actions }), [data, actions]);
    return <ErpDataContext.Provider value={value}>{children}</ErpDataContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useErpData() {
    const context = useContext(ErpDataContext);
    if (!context) throw new Error("useErpData must be used inside ErpDataProvider");
    return context;
}
