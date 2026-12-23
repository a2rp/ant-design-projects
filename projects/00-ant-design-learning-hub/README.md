# Ant Design Learning Hub

A responsive React learning workspace for understanding Ant Design, trying its components, and building a calm, consistent interface system. The site includes 115 routed learning pages, interactive examples, beginner-friendly explanations, and links to the official documentation.

**Live site:** [https://00-ant-design-learning-hub.vercel.app](https://00-ant-design-learning-hub.vercel.app)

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

## Screenshots

The screenshots below show the learning hub, its responsive layout, and examples from key learning areas. Select an image to view it at full size.

| Home page | Theme switcher |
| --- | --- |
| [<img src="docs/screenshots/home.png" alt="Ant Design Learning Hub home page" width="420" />](docs/screenshots/home.png) | [<img src="docs/screenshots/theme-switcher.png" alt="Theme switcher lesson with interactive theme controls" width="420" />](docs/screenshots/theme-switcher.png) |

| Foundation colors | Interactive Button lesson |
| --- | --- |
| [<img src="docs/screenshots/foundations-colors.png" alt="Foundation colors lesson" width="420" />](docs/screenshots/foundations-colors.png) | [<img src="docs/screenshots/component-button.png" alt="Interactive Ant Design Button lesson" width="420" />](docs/screenshots/component-button.png) |

| ProTable example | Mobile home page |
| --- | --- |
| [<img src="docs/screenshots/pro-table.png" alt="Ant Design ProTable example" width="420" />](docs/screenshots/pro-table.png) | [<img src="docs/screenshots/mobile-home.png" alt="Responsive Ant Design Learning Hub home page on a mobile screen" width="220" />](docs/screenshots/mobile-home.png) |

The root-level `screenshot.png` is the repository preview image for the Home page. The social sharing preview is available at [`public/preview.png`](public/preview.png).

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
docs/screenshots/   Page examples
public/             Logo, favicon, profile, and social preview assets
```

## Demo and data note

This is a frontend learning showcase. Sample projects, form submissions, and component data are demonstrations only; there is no backend, user account, or server synchronization.

## Build settings

The Vite production build targets ES2019 and does not emit source maps.
