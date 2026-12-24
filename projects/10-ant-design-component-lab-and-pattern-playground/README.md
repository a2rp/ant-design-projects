# Ant Design Component Lab and Pattern Playground

A frontend-only, multi-route Ant Design reference project. Each route demonstrates practical component usage, interaction state, responsive layout, and accessible UI patterns without a backend or login system.

## Routes

| Route | Coverage |
| --- | --- |
| `/` | Overview, coverage summary, and category links |
| `/inputs-forms` | Form validation, inputs, selectors, upload, date, color, rate, slider, and switches |
| `/data-display` | Table sorting/filtering/selection, Tree, Calendar, List, Descriptions, Statistic, Progress, Timeline, Empty |
| `/feedback-overlays` | Alert, message, notification, Modal, Drawer, Popconfirm, Popover, Tooltip, Tour, Spin, Result |
| `/navigation` | Menu, Breadcrumb, Tabs, Steps, Pagination, Anchor, Dropdown, Segmented |
| `/utilities` | FloatButton, Watermark, Mentions, QRCode, and help affordances |
| `/patterns` | Multi-step workflow, Transfer permissions, TreeSelect scope, searchable task table, responsive cards |

## Ant Design coverage

- Uses `ConfigProvider`, `App`, Ant Design reset styles, and Ant Design icons.
- Demonstrates local frontend state for validation, filtering, selection, overlays, navigation, and workflow progress.
- Uses the shared responsive shell with route-aware navigation, mobile drawer, dark theme toggle, sticky header, back-to-top control, and author footer link.
- Uses `NavLink` for all internal route navigation. External links remain normal anchors.
- Includes no backend, authentication, API, database, Playwright, or unrelated tooling.

## Screenshots

The screenshots below show the real rendered routes captured from the current build.

| View | Preview |
| --- | --- |
| Overview | ![Overview](public/screenshots/overview.png) |
| Inputs and forms | ![Inputs and forms](public/screenshots/inputs-forms.png) |
| Data display | ![Data display](public/screenshots/data-display.png) |
| Feedback and overlays | ![Feedback and overlays](public/screenshots/feedback-overlays.png) |
| Navigation | ![Navigation](public/screenshots/navigation.png) |
| Utilities | ![Utilities](public/screenshots/utilities.png) |
| UI patterns | ![UI patterns](public/screenshots/patterns.png) |
| Responsive mobile shell | ![Mobile overview](public/screenshots/mobile-overview.png) |
| Dark theme | ![Dark theme](public/screenshots/dark-data-display.png) |

## Run locally

```bash
npm install
npm run dev
```

Validation commands:

```bash
npm run lint
npm run build
```

## Project structure

```text
src/
├── components/       Shared Ant Design shell and navigation
├── design-system/    ConfigProvider, theme tokens, and persistence
├── pages/            Overview and component category routes
├── App.jsx           Application shell
├── AppRoutes.jsx     Lazy route registration
└── config.js         Site metadata and navigation
```

## Deployment

The project includes a Vercel SPA rewrite in `vercel.json`.

- **Production URL:** [Open the Component Lab](https://10-ant-design-component-lab-and-pat.vercel.app)
- **Vercel project:** `10-ant-design-component-lab-and-pattern-playground`
- **Deployment note:** Vercel Deployment Protection is currently enabled on the project. Disable it in Vercel project settings when public, no-login access is required.

## License

MIT. See [LICENSE](LICENSE).

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).
