import { useMemo, useState } from "react";
import { Button, Card, Input, Space, Table, Tag, Typography } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { NavLink } from "react-router-dom";
import PageHeader from "../../components/pageHeader";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency, getCategoryName, getSupplierName, getWarehouseName, getStockStatus } from "../../utils/formatters";
import ProductDrawer from "../../components/productDrawer";
import StockAdjustmentDrawer from "../../components/stockAdjustmentDrawer";

const stockColors = { "In stock": "green", "Low stock": "gold", "Out of stock": "red" };

export default function ProductsPage() {
    const { products, categories, suppliers, warehouses } = useErpData();
    const [search, setSearch] = useState("");
    const [selectedRowKeys, setSelectedRowKeys] = useState([]);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [adjustingIds, setAdjustingIds] = useState(null);
    const rows = useMemo(() => products.filter((product) => `${product.id} ${product.name} ${product.sku}`.toLowerCase().includes(search.toLowerCase())), [products, search]);

    const columns = [
        { title: "Product", dataIndex: "name", key: "name", fixed: "left", width: 230, sorter: (a, b) => a.name.localeCompare(b.name), render: (name, product) => <Space direction="vertical" size={0}><NavLink to={`/inventory/products/${product.id}`}><strong>{name}</strong></NavLink><Typography.Text type="secondary">{product.id} · {product.sku}</Typography.Text></Space> },
        { title: "Category", dataIndex: "categoryId", filters: categories.map((item) => ({ text: item.name, value: item.id })), onFilter: (value, record) => record.categoryId === value, render: (id) => getCategoryName(categories, id) },
        { title: "Supplier", dataIndex: "supplierId", render: (id) => getSupplierName(suppliers, id) },
        { title: "Warehouse", dataIndex: "warehouseId", render: (id) => getWarehouseName(warehouses, id) },
        { title: "Unit price", dataIndex: "price", align: "right", sorter: (a, b) => a.price - b.price, render: formatCurrency },
        { title: "On hand", dataIndex: "stock", align: "right", sorter: (a, b) => a.stock - b.stock, render: (stock, product) => <Space direction="vertical" size={0} align="end"><strong>{stock}</strong><Typography.Text type="secondary">Reorder at {product.reorderLevel}</Typography.Text></Space> },
        { title: "Status", key: "status", filters: Object.keys(stockColors).map((status) => ({ text: status, value: status })), onFilter: (value, record) => getStockStatus(record) === value, render: (_, product) => <Tag color={stockColors[getStockStatus(product)]}>{getStockStatus(product)}</Tag> },
        { title: "Action", key: "action", fixed: "right", render: (_, product) => <Space><NavLink to={`/inventory/products/${product.id}`}>Details</NavLink><Button type="link" onClick={() => { setEditingProduct(product); setDrawerOpen(true); }}>Edit</Button></Space> },
    ];

    return (
        <>
            <PageHeader title="Products" description="Review stock levels, suppliers, and warehouse placement across your catalog." breadcrumb={[{ label: "Inventory", to: "/inventory/products" }, { label: "Products" }]} extra={<Button type="primary" onClick={() => { setEditingProduct(null); setDrawerOpen(true); }}>Add product</Button>} />
            <Card>
                <Space direction="vertical" size="middle" style={{ width: "100%" }}>
                    <Space wrap style={{ justifyContent: "space-between", width: "100%" }}>
                        <Input allowClear prefix={<SearchOutlined />} placeholder="Search product, ID, or SKU" value={search} onChange={(event) => setSearch(event.target.value)} style={{ width: 320, maxWidth: "100%" }} />
                        {selectedRowKeys.length > 0 && <Space><Typography.Text>{selectedRowKeys.length} selected</Typography.Text><Button onClick={() => setAdjustingIds(selectedRowKeys)}>Adjust stock</Button></Space>}
                    </Space>
                    <Table rowKey="id" size="middle" scroll={{ x: 1180 }} dataSource={rows} columns={columns} rowSelection={{ selectedRowKeys, onChange: setSelectedRowKeys }} expandable={{ expandedRowRender: (product) => <Space wrap><span>SKU: <strong>{product.sku}</strong></span><span>Supplier: <strong>{getSupplierName(suppliers, product.supplierId)}</strong></span><span>Warehouse: <strong>{getWarehouseName(warehouses, product.warehouseId)}</strong></span><span>Reorder threshold: <strong>{product.reorderLevel}</strong></span><Button type="link" onClick={() => setAdjustingIds([product.id])}>Adjust stock</Button></Space> }} pagination={{ pageSize: 8, showSizeChanger: true, showTotal: (total) => `${total} products` }} />
                </Space>
            </Card>
            <ProductDrawer open={drawerOpen} product={editingProduct} onClose={() => setDrawerOpen(false)} />
            <StockAdjustmentDrawer open={Boolean(adjustingIds)} productIds={adjustingIds || []} onClose={() => { setAdjustingIds(null); setSelectedRowKeys([]); }} />
        </>
    );
}
