import { config } from "../config";

const currencyFormatter = new Intl.NumberFormat(config.settings.locale, {
    style: "currency",
    currency: config.settings.currency,
    maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat(config.settings.locale, {
    month: "short",
    day: "numeric",
    year: "numeric",
});

export const formatCurrency = (amount) =>
    currencyFormatter.format(Number.isFinite(Number(amount)) ? Number(amount) : 0);

export const parseLocalDate = (isoDate) => {
    if (!isoDate) return null;

    const date = new Date(`${isoDate}T12:00:00`);
    return Number.isNaN(date.getTime()) ? null : date;
};

export const formatDate = (isoDate) => {
    const date = parseLocalDate(isoDate);
    return date ? dateFormatter.format(date) : "-";
};

export const getMonthKey = (isoDate) => isoDate?.slice(0, 7) ?? "";

export const getCurrentMonthKey = () => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
};

export const getCurrentMonthLabel = () =>
    new Intl.DateTimeFormat(config.settings.locale, {
        month: "long",
        year: "numeric",
    }).format(new Date());

export const summarizeTransactions = (transactions) => {
    const income = transactions.reduce(
        (total, item) => total + (item.type === "income" ? Number(item.amount) : 0),
        0,
    );
    const expenses = transactions.reduce(
        (total, item) => total + (item.type === "expense" ? Number(item.amount) : 0),
        0,
    );

    return {
        income,
        expenses,
        balance: income - expenses,
        savingsRate: income > 0 ? Math.max(0, ((income - expenses) / income) * 100) : 0,
    };
};

export const calculateCategorySpend = (transactions) => {
    const totals = new Map();

    transactions.forEach((item) => {
        if (item.type !== "expense") return;
        totals.set(item.categoryId, (totals.get(item.categoryId) ?? 0) + Number(item.amount));
    });

    return totals;
};

export const filterTransactions = (transactions, filters = {}) => {
    const query = filters.search?.trim().toLocaleLowerCase() ?? "";

    return transactions.filter((item) => {
        if (filters.type && filters.type !== "all" && item.type !== filters.type) return false;
        if (filters.categoryId && filters.categoryId !== "all" && item.categoryId !== filters.categoryId) return false;
        if (filters.startDate && item.date < filters.startDate) return false;
        if (filters.endDate && item.date > filters.endDate) return false;
        if (query && !`${item.description} ${item.account}`.toLocaleLowerCase().includes(query)) return false;
        return true;
    });
};

export const getMonthlyTrend = (transactions, monthCount = 6) => {
    const now = new Date();
    const months = [];

    for (let offset = monthCount - 1; offset >= 0; offset -= 1) {
        const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        months.push({
            monthKey,
            month: new Intl.DateTimeFormat(config.settings.locale, { month: "short" }).format(date),
            income: 0,
            expenses: 0,
        });
    }

    const byMonth = new Map(months.map((month) => [month.monthKey, month]));
    transactions.forEach((item) => {
        const month = byMonth.get(getMonthKey(item.date));
        if (!month) return;
        const key = item.type === "expense" ? "expenses" : "income";
        month[key] += Number(item.amount);
    });

    return months;
};
