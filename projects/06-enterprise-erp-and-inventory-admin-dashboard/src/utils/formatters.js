import { config } from "../config";

export const formatCurrency = (amount) => new Intl.NumberFormat(config.settings.locale, {
    style: "currency",
    currency: config.settings.currency,
    maximumFractionDigits: 2,
}).format(Number(amount) || 0);

export const formatDate = (value, options = { dateStyle: "medium" }) => {
    if (!value) return "-";
    return new Intl.DateTimeFormat(config.settings.locale, options).format(new Date(`${value}T12:00:00`));
};

export const formatNumber = (value) => new Intl.NumberFormat(config.settings.locale).format(Number(value) || 0);

export const getProductName = (products, id) => products.find((product) => product.id === id)?.name ?? "Unknown product";
export const getSupplierName = (suppliers, id) => suppliers.find((supplier) => supplier.id === id)?.name ?? "Unknown supplier";
export const getWarehouseName = (warehouses, id) => warehouses.find((warehouse) => warehouse.id === id)?.name ?? "Unknown warehouse";
export const getCategoryName = (categories, id) => categories.find((category) => category.id === id)?.name ?? "Uncategorized";

export const getStockStatus = (product) => {
    if (product.stock <= 0) return "Out of stock";
    if (product.stock <= product.reorderLevel) return "Low stock";
    return "In stock";
};
