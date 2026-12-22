# Ant Design Custom Design System Showcase

A responsive React learning workspace for understanding Ant Design, trying its components, and building a calm, consistent interface system. The site includes 115 routed learning pages, interactive examples, beginner-friendly explanations, and links to the official documentation.

## What you can learn

- **Foundations:** design values, color roles, typography, responsive grid, icon usage, motion, and accessibility.
- **Theming:** seed/map/alias tokens, component overrides, CSS variables, light and dark algorithms, compact density, and a persistent high-contrast theme.
- **Components:** the current Ant Design categories - general, layout, navigation, data entry, data display, feedback, and other - with a dedicated route and interactive example for every component detail page.
- **Utilities and guides:** installation, reset styles, icons, localization, right-to-left layout, TypeScript, server-side rendering, and migration.
- **Pro Components:** ProLayout, ProForm, ProTable, ProDescriptions, ProList, and EditableProTable examples using the separate Pro Components package.

Each lesson explains what a pattern does, when to use it, key ideas, a practical example, step-by-step guidance, common mistakes, an exercise with its answer, accessibility checks, and official references. All 73 Ant Design component detail routes include an interactive preview, such as a selectable control, responsive layout, dialog, notification, or data display. The six Pro Components lessons render working examples from the installed package. Preview data and actions stay in the browser and do not call a backend.

## Routes and navigation

The route and sidebar hierarchy share one source of truth in `src/data/siteData.json`. The root path redirects to `/home`. Example routes include:

- `/foundations/colors`
- `/theming/dynamic-theme-switcher`
- `/components/data-entry/select`
- `/utilities/localization`
- `/pro-components/pro-table`

The slide-out menu supports nested sections, route search, active-page expansion, and keyboard dismissal. Choose Light, Dark, or High contrast in the top bar. The selection is saved in browser `localStorage` and restored on refresh.

## Technology

- React 19 and Vite
- React Router for lazy-loaded pages
- Ant Design 6 and `@ant-design/icons`
- Ant Design Pro Components 3 for the advanced business-component lessons
- CSS Modules with nested selectors and responsive rules
- Playwright CLI with Microsoft Edge for route checks and screenshot capture

## Run the project

From this folder, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Use these commands for code checks and the production build:

```bash
npm run lint
npm run build
npm run preview
```

For browser verification, keep the Vite server running, then open another terminal in this folder. The script checks every navigation route, confirms each lesson has its own explanation and code example, verifies that all 73 component pages render an interactive preview, tests theme persistence plus the Empty, Tour, Message, Notification, Modal, Drawer, Dropdown, App, and utility interactions, and captures the screenshots listed below. It uses Playwright with Microsoft Edge by default and can use another Playwright-supported channel through `PLAYWRIGHT_CHANNEL`.

```powershell
$env:PLAYWRIGHT_CHANNEL = "msedge"
npm run verify:ui
```

If Microsoft Edge is not installed, install a Playwright browser and set `PLAYWRIGHT_CHANNEL` to a supported channel before running the script.

## Screenshots

- [Home page](docs/screenshots/home.png)
- [Foundation color lesson](docs/screenshots/foundations-colors.png)
- [Interactive Button lesson](docs/screenshots/component-button.png)
- [Theme switcher](docs/screenshots/theme-switcher.png)
- [ProTable example](docs/screenshots/pro-table.png)
- [Mobile Home page](docs/screenshots/mobile-home.png)
- [Social preview image](public/preview.png)

The root-level `screenshot.png` is the repository preview for the Home page. The screenshot command can recreate these images with `npm run verify:ui`.

## Project structure

```text
src/
  components/       Shared header, footer, loading, and Pro demo components
  context/          Shared theme context
  data/             Sidebar routes and lesson content
  hooks/            Theme state and persistence
  pages/            Home, lesson, and not-found pages
  App.jsx           Shared layout and Ant Design ConfigProvider
  AppRoutes.jsx     Lazy route definitions
  index.css         Global reset and accessible defaults
  theme.css         Light, dark, and high-contrast tokens
scripts/
  verify-and-capture.mjs
docs/screenshots/   Playwright-captured page examples
public/             Logo, favicon, profile, and social preview assets
```

## Demo and data note

This is a frontend learning showcase. Sample projects, form submissions, and component data are demonstrations only; there is no backend, user account, or server synchronization.

## Build settings

The Vite production build targets ES2019 and does not emit source maps.
