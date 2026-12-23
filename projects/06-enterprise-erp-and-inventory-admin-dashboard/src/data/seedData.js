export const categories = [
    { id: "cat-electronics", name: "Electronics", description: "Devices and accessories" },
    { id: "cat-office", name: "Office supplies", description: "Everyday workplace essentials" },
    { id: "cat-furniture", name: "Furniture", description: "Workspace furniture" },
    { id: "cat-safety", name: "Safety", description: "Protective equipment" },
];

export const warehouses = [
    { id: "wh-east", name: "East Coast Distribution", city: "Newark, NJ", capacity: 18000 },
    { id: "wh-central", name: "Central Fulfillment", city: "Columbus, OH", capacity: 24000 },
    { id: "wh-west", name: "West Coast Hub", city: "Reno, NV", capacity: 16000 },
];

export const suppliers = [
    { id: "sup-nova", name: "Nova Supply Co.", email: "orders@novasupply.example", rating: 4.8, status: "Active" },
    { id: "sup-apex", name: "Apex Office Group", email: "hello@apexoffice.example", rating: 4.6, status: "Active" },
    { id: "sup-north", name: "Northstar Components", email: "sales@northstarparts.example", rating: 4.3, status: "Review" },
    { id: "sup-urban", name: "Urban Workspace", email: "team@urbanworkspace.example", rating: 4.7, status: "Active" },
];

export const products = [
    { id: "PRD-1001", name: "Wireless barcode scanner", sku: "SCN-2401", categoryId: "cat-electronics", supplierId: "sup-nova", warehouseId: "wh-east", price: 129.99, stock: 42, reorderLevel: 20, status: "In stock" },
    { id: "PRD-1002", name: "Thermal label roll (6 pack)", sku: "LBL-6100", categoryId: "cat-office", supplierId: "sup-apex", warehouseId: "wh-central", price: 24.5, stock: 18, reorderLevel: 24, status: "Low stock" },
    { id: "PRD-1003", name: "Adjustable monitor arm", sku: "FRN-3210", categoryId: "cat-furniture", supplierId: "sup-urban", warehouseId: "wh-west", price: 89, stock: 64, reorderLevel: 15, status: "In stock" },
    { id: "PRD-1004", name: "Protective shipping gloves", sku: "SAF-1120", categoryId: "cat-safety", supplierId: "sup-north", warehouseId: "wh-east", price: 18.75, stock: 0, reorderLevel: 30, status: "Out of stock" },
    { id: "PRD-1005", name: "USB-C docking station", sku: "TEC-8840", categoryId: "cat-electronics", supplierId: "sup-nova", warehouseId: "wh-central", price: 219, stock: 31, reorderLevel: 12, status: "In stock" },
    { id: "PRD-1006", name: "Ergonomic task chair", sku: "FRN-4452", categoryId: "cat-furniture", supplierId: "sup-urban", warehouseId: "wh-west", price: 349, stock: 9, reorderLevel: 10, status: "Low stock" },
    { id: "PRD-1007", name: "Packing tape dispenser", sku: "OPS-2034", categoryId: "cat-office", supplierId: "sup-apex", warehouseId: "wh-east", price: 32.25, stock: 57, reorderLevel: 16, status: "In stock" },
    { id: "PRD-1008", name: "Safety glasses, clear", sku: "SAF-3108", categoryId: "cat-safety", supplierId: "sup-north", warehouseId: "wh-central", price: 11.9, stock: 26, reorderLevel: 18, status: "In stock" },
];

export const orders = [
    { id: "ORD-7301", customer: "Pine & Co. Retail", date: "2026-12-22", total: 1649.88, status: "Processing", items: [{ productId: "PRD-1001", quantity: 8 }, { productId: "PRD-1002", quantity: 24 }] },
    { id: "ORD-7300", customer: "Cedarline Workspace", date: "2026-12-21", total: 1396, status: "Shipped", items: [{ productId: "PRD-1006", quantity: 4 }] },
    { id: "ORD-7299", customer: "Atlas Field Services", date: "2026-12-20", total: 837.5, status: "Delivered", items: [{ productId: "PRD-1004", quantity: 20 }, { productId: "PRD-1008", quantity: 35 }] },
    { id: "ORD-7298", customer: "Brightpath Learning", date: "2026-12-19", total: 2190, status: "Pending", items: [{ productId: "PRD-1005", quantity: 10 }] },
    { id: "ORD-7297", customer: "Pine & Co. Retail", date: "2026-12-18", total: 516, status: "Cancelled", items: [{ productId: "PRD-1003", quantity: 4 }] },
    { id: "ORD-7296", customer: "Northwind Studio", date: "2026-12-17", total: 967.5, status: "Delivered", items: [{ productId: "PRD-1003", quantity: 7 }, { productId: "PRD-1007", quantity: 10 }] },
];

export const initialData = { products, orders, suppliers, categories, warehouses };
