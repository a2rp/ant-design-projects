export const getInventoryMetrics = (products) => ({
    productCount: products.length,
    totalUnits: products.reduce((sum, product) => sum + product.stock, 0),
    inventoryValue: products.reduce((sum, product) => sum + product.price * product.stock, 0),
    lowStockCount: products.filter((product) => product.stock > 0 && product.stock <= product.reorderLevel).length,
    outOfStockCount: products.filter((product) => product.stock === 0).length,
});

export const getOrderMetrics = (orders) => ({
    orderCount: orders.length,
    revenue: orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0),
    pendingCount: orders.filter((order) => ["Pending", "Processing"].includes(order.status)).length,
    fulfilledCount: orders.filter((order) => ["Shipped", "Delivered"].includes(order.status)).length,
});

export const getMonthlyOrderTotals = (orders, monthCount = 6) => {
    const now = new Date();
    return Array.from({ length: monthCount }, (_, index) => {
        const monthDate = new Date(now.getFullYear(), now.getMonth() - monthCount + index + 1, 1);
        const key = `${monthDate.getFullYear()}-${String(monthDate.getMonth() + 1).padStart(2, "0")}`;
        const total = orders.filter((order) => order.date.startsWith(key) && order.status !== "Cancelled").reduce((sum, order) => sum + order.total, 0);
        return { month: monthDate.toLocaleString("en-US", { month: "short" }), revenue: total };
    });
};
