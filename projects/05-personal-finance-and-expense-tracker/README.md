# 05 - Personal Finance and Expense Tracker

Ledgerly is a responsive, multi-page finance dashboard built with React, Vite, and Ant Design. It demonstrates how to review sample income and expenses, manage monthly category budgets, and compare cash-flow trends.

> **Demo data only:** all transactions and budgets are fictional. Changes live in page memory and reset when the browser is refreshed. This project has no backend, account connection, or financial-data storage.

## Live demo

Explore the deployed app at [05-personal-finance-and-expense-tra.vercel.app](https://05-personal-finance-and-expense-tra.vercel.app). Direct requests to the overview, transactions, budgets, and reports routes are configured to load the React application.

## Screenshots

### Overview

![Ledgerly overview dashboard](screenshot.png)

### Transactions and add-transaction form

![Transaction list with filters, sorting, pagination, and edit/delete actions](docs/screenshots/transactions.png)

![Add transaction drawer](docs/screenshots/transaction-drawer.png)

### Budgets and reports

![Monthly category budgets](docs/screenshots/budgets.png)

![Cash-flow report and expense category summary](docs/screenshots/reports.png)

### Mobile layout

![Ledgerly overview at a mobile viewport](docs/screenshots/mobile.png)

## Pages and examples

- **Overview (`/`)** - monthly income, expenses, net cash flow, budget remaining, recent activity, category budgets, and a spending chart. Choose a month to review that month’s demo figures.
- **Transactions (`/transactions`)** - search descriptions, filter by type and category, choose a date range, sort columns, and move between table pages. Add or edit a transaction in an Ant Design `Drawer`; delete entries with a confirmation prompt.
- **Budgets (`/budgets`)** - compare category spending with monthly limits and adjust limits in a form. The overview reflects the changes while the app remains open.
- **Reports (`/reports`)** - compare income and expenses over 30 days, 90 days, or six months, or select a custom date range.

The header and mobile drawer provide route navigation and a light/dark theme switch. The layout uses Ant Design components and theme tokens throughout.

## Ant Design topics demonstrated

- `ConfigProvider`, `theme.defaultAlgorithm`, and `theme.darkAlgorithm`
- `Layout`, responsive navigation, `Drawer`, and `Menu`
- `Card`, `Statistic`, `Progress`, `Table`, `Tag`, and `Empty`
- `Form`, `Input`, `InputNumber`, `Select`, and `DatePicker.RangePicker`
- `Popconfirm`, Ant Design feedback messages, and loading fallback
- Ant Design Charts for category spending and monthly cash-flow summaries
- React Router lazy-loaded routes, reusable page headers, and responsive CSS Modules

## Run locally

Open a terminal in this project directory and install the listed dependencies:

```bash
npm install
npm run dev
```

Vite prints a local address, usually `http://localhost:5173`. Open that address to explore the app.

## Available commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run lint` | Checks the source files with ESLint. |
| `npm run build` | Creates the optimized production files in `dist/`. |
| `npm run preview` | Serves the production build locally for a final check. |

## Project structure

```text
public/                 Browser icon, logo, and social preview image
docs/screenshots/       Screenshots of the main routes and interactions
src/components/         Shared header, footer, charts, forms, and summaries
src/data/               Fictional transactions, categories, and budgets
src/pages/              Overview, transactions, budgets, and reports routes
src/theme/              Light/dark theme context and Ant Design tokens
src/utils/              Currency, date, filtering, and summary helpers
src/AppRoutes.jsx       Lazy-loaded route definitions
src/config.js           App identity, navigation, and links
```

## Technology

React, Vite, React Router, Ant Design, Ant Design Charts, Day.js, and CSS Modules.

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net). See the [source repository](https://github.com/a2rp/ant-design-projects).

## License

Released under the MIT License. See [LICENSE](LICENSE).
