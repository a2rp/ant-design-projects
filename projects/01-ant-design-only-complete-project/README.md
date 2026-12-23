# 01 - Ant Design Only Complete Project

A route-based, interactive reference for learning and exploring Ant Design. The goal is to cover Ant Design foundations, theming, component categories, component variants, and practical usage patterns in one organized application.

This project is the hands-on component showcase in the Ant Design projects collection. The [Ant Design Learning Hub](../00-ant-design-learning-hub/README.md) provides guided explanations and lessons; this project focuses on working examples that visitors can open, change, and compare.

## Project goals

- Organize the library into clear categories and subcategories.
- Give each topic its own route so it can be opened, shared, and bookmarked directly.
- Show working Ant Design components with useful variants, states, and interactions.
- Explain the purpose of each example and include complete usage examples where they help.
- Demonstrate responsive layouts, accessible labels and keyboard behavior, validation, and useful empty, loading, success, and error states.
- Keep the application focused on Ant Design and React. Examples use local demonstration data and do not require a production service.

## Planned coverage

The navigation will follow the official Ant Design component groups. The catalog includes components added in recent Ant Design releases, so the official overview remains the source of truth when the project is expanded.

### Foundations

Design values, colors, typography, layout and grid, icons, motion, and accessibility. These pages explain the shared visual and interaction rules that appear throughout the component examples.

### Theming

ConfigProvider, design tokens, theme algorithms, light and dark themes, component token overrides, and runtime theme changes.

### Components

Each category will have a landing route and each component will have its own route. The categories include:

- **General:** Button, FloatButton, Icon, and Typography
- **Layout:** Divider, Flex, Grid, Layout, Masonry, Space, and Splitter
- **Navigation:** Anchor, Breadcrumb, Dropdown, Menu, Pagination, Steps, and Tabs
- **Data Entry:** AutoComplete, Cascader, Checkbox, ColorPicker, DatePicker, Form, Input, InputNumber, Mentions, Radio, Rate, Select, Slider, Switch, TimePicker, Transfer, TreeSelect, and Upload
- **Data Display:** Avatar, Badge, Calendar, Card, Carousel, Collapse, Descriptions, Empty, Image, List, Listy, Popover, QRCode, Segmented, Statistic, Table, Tag, Timeline, Tooltip, Tour, and Tree
- **Feedback:** Alert, Drawer, Message, Modal, Notification, Popconfirm, Progress, Result, Skeleton, Spin, and Watermark
- **Other:** Affix, App, BorderBeam, ConfigProvider, and Util

The official Ant Design overview also lists the Ant Design Pro Components family separately. If included, those pages will live in their own clearly labeled group so visitors can tell core Ant Design components from Pro Components. The planned Pro coverage includes ProLayout, ProForm, ProTable, ProDescriptions, ProList, and EditableProTable.

For example, a Select page will live under a route such as `/components/data-entry/select`, alongside examples for its common modes, search, multiple selection, custom rendering, and form usage.

### Utilities and practical guides

Focused guides will connect the components to common tasks such as form validation, table filtering and pagination, overlays, feedback messages, responsive composition, localization, and reusable application patterns. Related advanced components may be grouped separately so the scope of the core Ant Design library remains clear.

## Current status

The React Router multi-page starter has been copied into this project as the application foundation. Its example pages and branding are starter content. Ant Design coverage, category routes, and interactive component examples are planned project work and should not be considered complete until they are implemented and checked.

## Planned technology

- React and React Router
- Ant Design and the official Ant Design icon package
- Vite
- JavaScript build target: ES2019, with source maps disabled

The copied starter currently has React Router and Vite configured. Ant Design dependencies and the component showcase are part of the work to be added.

## Run locally

From this project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run lint and create a production build with:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

The shared application shell and route setup live in `src`. Page components are grouped by route, while the navigation data is kept in one central data file so the sidebar and route directory can use the same source of truth.

```text
src/
  components/       Shared application components
  context/          Shared context
  data/             Navigation and site data
  hooks/            Shared hooks
  pages/            Route page components
  providers/        Application providers
  App.jsx
  AppRoutes.jsx
  main.jsx
```

As component categories are added, keep their route definitions and navigation entries consistent. Use React Router navigation for internal pages and ordinary external links for official documentation and other websites.

## References

- [Ant Design component overview](https://ant.design/components/overview/)
- [Ant Design design principles](https://ant.design/docs/spec/introduce/)
- [Ant Design theming](https://ant.design/docs/react/customize-theme/)
- [Ant Design GitHub repository](https://github.com/ant-design/ant-design)
