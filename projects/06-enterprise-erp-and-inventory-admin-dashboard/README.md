# 06 - Enterprise ERP and Inventory Admin Dashboard

Northstar ERP is a responsive, multi-route operations dashboard built with React, Vite, React Router, and Ant Design. The project brings inventory, orders, suppliers, warehouses, and operational reporting into one fictional workspace.

> **Demo workspace:** records are sample data stored in this browser’s local storage. There is no backend, authentication, or shared server database. Use **Settings → Reset demo data** to restore the original examples.

## Live demo

Explore Northstar ERP at [06-enterprise-erp-and-inventory-adm.vercel.app](https://06-enterprise-erp-and-inventory-adm.vercel.app). The overview and nested routes are configured to load directly.

**Project folder:** [Browse the source on GitHub](https://github.com/a2rp/ant-design-projects/tree/main/projects/06-enterprise-erp-and-inventory-admin-dashboard)

## Screenshots

The gallery below covers the overview, every route, and the main product and stock workflows. Each image is stored in the project so the screenshots render on GitHub and in the deployed source repository.

### Overview and responsive navigation

![Overview dashboard with inventory health, order status, and footer author credit](screenshot.png)

![Mobile navigation drawer open with Inventory expanded and Products selected](screenshots/mobile-navigation.png)

### Inventory and stock workflows

The product list screenshot shows the catalog table and its search, sorting, selection, and row actions. The next two captures show the create-product drawer and the stock adjustment flow.

![Product catalog with search, sortable columns, row selection, and product actions](screenshots/products.png)

![Add product drawer with the product form](screenshots/product-form.png)

![Stock adjustment drawer for receiving or removing inventory](screenshots/stock-adjustment.png)

![Product details with stock, reorder information, supplier, warehouse, and related orders](screenshots/product-details.png)

![Category inventory table with product counts, units, and inventory value](screenshots/categories.png)

![Warehouse capacity, product lines, unit allocation, and stock value](screenshots/warehouses.png)

### Orders, suppliers, and reporting

![Orders table with status, dates, totals, and order actions](screenshots/orders.png)

![Order details with line items, totals, fulfillment progress, and status controls](screenshots/order-details.png)

![Supplier directory with contacts, ratings, status, and product coverage](screenshots/suppliers.png)

![Reports with date controls, revenue chart, order rows, and CSV export action](screenshots/reports.png)

### Settings

![Settings with appearance preference and demo data reset controls](screenshots/settings.png)

## Pages

- **Overview (`/`)** - revenue and stock summary cards, replenishment alerts, recent orders, inventory health, and charts for order status and inventory value by category.
- **Products (`/inventory/products`)** - search by product, ID, or SKU; sort and filter columns; expand row details; select multiple products; create or edit products; and receive or remove stock.
- **Product details (`/inventory/products/:productId`)** - category, supplier, warehouse, stock value, reorder point, related orders, and product/stock actions.
- **Categories (`/inventory/categories`)** - product counts, units, category inventory value, and a form for adding a category.
- **Warehouses (`/inventory/warehouses`)** - product lines, unit allocation, capacity utilization, and estimated stock value by location.
- **Orders (`/orders`)** - searchable and sortable orders with date and status filters.
- **Order details (`/orders/:orderId`)** - line items, totals, fulfillment progress, and an editable order status.
- **Suppliers (`/suppliers`)** - supplier contacts, ratings, status, product coverage, and associated stock value.
- **Reports (`/reports`)** - date-filtered revenue summaries, charts, order rows, and CSV export.
- **Settings (`/settings`)** - appearance preference and a confirmed reset of local demo changes.

Unknown paths show a not-found page. Routes load lazily and support direct navigation when served through Vite’s SPA fallback.

## Ant Design topics demonstrated

- `ConfigProvider`, design tokens, and light/dark theme algorithms
- `Layout`, collapsible `Sider`, responsive mobile `Drawer` navigation, `Menu`, `Breadcrumb`, and responsive layouts
- `Table` sorting, filters, expanded rows, fixed columns, selection, and pagination
- `Form`, `Drawer`, `Modal`, `Select`, `InputNumber`, and validation
- `Statistic`, `Progress`, `Alert`, `Tag`, `Descriptions`, `Steps`, `Result`, `Rate`, and `Popconfirm`
- Ant Design Charts `Column` and `Pie`
- React Router lazy routes, detail parameters, route-aware active navigation and submenu expansion on refresh, and page titles

## Run locally

```bash
npm install
npm run dev
```

Open the local address Vite prints, usually `http://localhost:5173`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run lint` | Check source files with ESLint. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |

## Project structure

```text
public/                 Favicon and social preview image
screenshots/            Route and workflow screenshots shown in this README
src/components/         Shared page header, product form, and stock adjustment drawer
src/context/            Theme and browser-local ERP data providers
src/data/               Fictional categories, products, suppliers, warehouses, and orders
src/pages/              Dashboard and inventory, order, supplier, report, and settings routes
src/theme/              Ant Design theme tokens and algorithms
src/utils/              Currency/date formatting and dashboard metrics
src/AppRoutes.jsx       Lazy-loaded route definitions
src/config.js           Product identity and navigation source of truth
screenshot.png          Root screenshot of the operations overview
```

## Technology

React, Vite, React Router, Ant Design, Ant Design Charts, Day.js, and CSS Modules.

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net). Source code is in the [Ant Design projects repository](https://github.com/a2rp/ant-design-projects).
