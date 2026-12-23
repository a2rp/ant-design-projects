const dateDaysAgo = (days) => {
    const date = new Date();
    date.setHours(12, 0, 0, 0);
    date.setDate(date.getDate() - days);
    return date.toISOString().slice(0, 10);
};

export const demoNotice =
    "Demo data only. These fictional examples are stored in page memory and reset when you refresh.";

export const categories = [
    { id: "housing", label: "Housing", color: "#64748b", kind: "expense" },
    { id: "food", label: "Food & dining", color: "#8b7355", kind: "expense" },
    { id: "transport", label: "Transport", color: "#657b83", kind: "expense" },
    { id: "utilities", label: "Utilities", color: "#7a7f87", kind: "expense" },
    { id: "health", label: "Health", color: "#71806b", kind: "expense" },
    { id: "shopping", label: "Shopping", color: "#8a7185", kind: "expense" },
    { id: "subscriptions", label: "Subscriptions", color: "#6f7890", kind: "expense" },
    { id: "salary", label: "Salary", color: "#52745c", kind: "income" },
    { id: "freelance", label: "Freelance", color: "#527184", kind: "income" },
    { id: "other", label: "Other", color: "#858585", kind: "both" },
];

export const sampleTransactions = [
    { id: "txn-001", date: dateDaysAgo(0), description: "Neighborhood market", categoryId: "food", type: "expense", amount: 42.8, account: "Everyday account" },
    { id: "txn-002", date: dateDaysAgo(1), description: "Monthly salary", categoryId: "salary", type: "income", amount: 4250, account: "Everyday account" },
    { id: "txn-003", date: dateDaysAgo(2), description: "City transit pass", categoryId: "transport", type: "expense", amount: 68, account: "Everyday account" },
    { id: "txn-004", date: dateDaysAgo(3), description: "Electricity bill", categoryId: "utilities", type: "expense", amount: 91.35, account: "Everyday account" },
    { id: "txn-005", date: dateDaysAgo(4), description: "Lunch with friends", categoryId: "food", type: "expense", amount: 36.5, account: "Everyday account" },
    { id: "txn-006", date: dateDaysAgo(5), description: "Design project payment", categoryId: "freelance", type: "income", amount: 680, account: "Savings account" },
    { id: "txn-007", date: dateDaysAgo(6), description: "Pharmacy essentials", categoryId: "health", type: "expense", amount: 27.9, account: "Everyday account" },
    { id: "txn-008", date: dateDaysAgo(7), description: "Streaming subscription", categoryId: "subscriptions", type: "expense", amount: 14.99, account: "Everyday account" },
    { id: "txn-009", date: dateDaysAgo(9), description: "Home supplies", categoryId: "shopping", type: "expense", amount: 54.2, account: "Everyday account" },
    { id: "txn-010", date: dateDaysAgo(10), description: "Rent payment", categoryId: "housing", type: "expense", amount: 1320, account: "Everyday account" },
    { id: "txn-011", date: dateDaysAgo(12), description: "Coffee shop", categoryId: "food", type: "expense", amount: 8.75, account: "Everyday account" },
    { id: "txn-012", date: dateDaysAgo(14), description: "Internet service", categoryId: "utilities", type: "expense", amount: 59, account: "Everyday account" },
    { id: "txn-013", date: dateDaysAgo(16), description: "Weekend groceries", categoryId: "food", type: "expense", amount: 76.4, account: "Everyday account" },
    { id: "txn-014", date: dateDaysAgo(18), description: "Book store", categoryId: "shopping", type: "expense", amount: 31.25, account: "Everyday account" },
    { id: "txn-015", date: dateDaysAgo(21), description: "Online consulting session", categoryId: "freelance", type: "income", amount: 240, account: "Savings account" },
    { id: "txn-016", date: dateDaysAgo(24), description: "Household supplies", categoryId: "other", type: "expense", amount: 23.6, account: "Everyday account" },
    { id: "txn-017", date: dateDaysAgo(27), description: "Gym membership", categoryId: "health", type: "expense", amount: 39, account: "Everyday account" },
    { id: "txn-018", date: dateDaysAgo(29), description: "Music subscription", categoryId: "subscriptions", type: "expense", amount: 10.99, account: "Everyday account" },
];

export const sampleBudgets = [
    { id: "budget-housing", categoryId: "housing", monthlyLimit: 1500 },
    { id: "budget-food", categoryId: "food", monthlyLimit: 500 },
    { id: "budget-transport", categoryId: "transport", monthlyLimit: 180 },
    { id: "budget-utilities", categoryId: "utilities", monthlyLimit: 220 },
    { id: "budget-health", categoryId: "health", monthlyLimit: 160 },
    { id: "budget-shopping", categoryId: "shopping", monthlyLimit: 260 },
    { id: "budget-subscriptions", categoryId: "subscriptions", monthlyLimit: 80 },
    { id: "budget-other", categoryId: "other", monthlyLimit: 120 },
];

export const sampleAccounts = ["Everyday account", "Savings account"];
