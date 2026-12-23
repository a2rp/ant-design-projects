import { useState } from "react";
import { Button, Card, Col, Descriptions, Result, Row, Space, Table, Tag } from "antd";
import { useParams } from "react-router-dom";
import { NavLink } from "react-router-dom";
import PageHeader from "../../components/pageHeader";
import ProductDrawer from "../../components/productDrawer";
import StockAdjustmentDrawer from "../../components/stockAdjustmentDrawer";
import { useErpData } from "../../context/ErpDataContext";
import { formatCurrency, formatDate, getCategoryName, getStockStatus, getSupplierName, getWarehouseName } from "../../utils/formatters";

const colors = { "In stock": "green", "Low stock": "gold", "Out of stock": "red" };

export default function ProductDetailsPage() {
    const { productId } = useParams();
    const { products, orders, categories, suppliers, warehouses } = useErpData();
    const [editOpen, setEditOpen] = useState(false);
    const [adjustOpen, setAdjustOpen] = useState(false);
    const product = products.find((item) => item.id === productId);
    if (!product) return <Result status="404" title="Product not found" extra={<Button type="primary"><NavLink to="/inventory/products">Back to products</NavLink></Button>} />;

    const relatedOrders = orders.filter((order) => order.items.some((item) => item.productId === product.id));
    return (
        <>
            <PageHeader title={product.name} description={`${product.id} · SKU ${product.sku}`} breadcrumb={[{ label: "Inventory", to: "/inventory/products" }, { label: "Products", to: "/inventory/products" }, { label: product.name }]} extra={<Space><Button onClick={() => setAdjustOpen(true)}>Adjust stock</Button><Button type="primary" onClick={() => setEditOpen(true)}>Edit product</Button></Space>} />
            <Row gutter={[16, 16]}>
                <Col xs={24} xl={15}><Card title="Product information"><Descriptions column={{ xs: 1, sm: 2 }} bordered size="small"><Descriptions.Item label="Category">{getCategoryName(categories, product.categoryId)}</Descriptions.Item><Descriptions.Item label="Status"><Tag color={colors[getStockStatus(product)]}>{getStockStatus(product)}</Tag></Descriptions.Item><Descriptions.Item label="Supplier">{getSupplierName(suppliers, product.supplierId)}</Descriptions.Item><Descriptions.Item label="Warehouse">{getWarehouseName(warehouses, product.warehouseId)}</Descriptions.Item><Descriptions.Item label="Unit price">{formatCurrency(product.price)}</Descriptions.Item><Descriptions.Item label="Inventory value">{formatCurrency(product.price * product.stock)}</Descriptions.Item><Descriptions.Item label="Units on hand">{product.stock}</Descriptions.Item><Descriptions.Item label="Reorder threshold">{product.reorderLevel}</Descriptions.Item></Descriptions></Card></Col>
                <Col xs={24} xl={9}><Card title="Replenishment status"><div style={{ fontSize: 36, fontWeight: 700 }}>{product.stock}</div><p>units currently available</p><p>Reorder when stock reaches <strong>{product.reorderLevel}</strong>.</p><Tag color={colors[getStockStatus(product)]}>{getStockStatus(product)}</Tag></Card></Col>
            </Row>
            <Card title="Order history" style={{ marginTop: 16 }}>
                <Table rowKey="id" size="small" pagination={false} dataSource={relatedOrders} locale={{ emptyText: "No orders include this product yet." }} columns={[{ title: "Order", dataIndex: "id", render: (id) => <NavLink to={`/orders/${id}`}>{id}</NavLink> }, { title: "Customer", dataIndex: "customer" }, { title: "Date", dataIndex: "date", render: formatDate }, { title: "Quantity", render: (_, order) => order.items.find((item) => item.productId === product.id)?.quantity }, { title: "Order total", dataIndex: "total", render: formatCurrency }]} />
            </Card>
            <ProductDrawer open={editOpen} product={product} onClose={() => setEditOpen(false)} />
            <StockAdjustmentDrawer open={adjustOpen} productIds={[product.id]} onClose={() => setAdjustOpen(false)} />
        </>
    );
}
