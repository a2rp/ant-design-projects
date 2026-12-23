# 01 - Ant Design Only Complete Project

A route-based learning and reference application for Ant Design. It brings foundations, theming, component examples, and practical guides into one navigable project.

This is the hands-on showcase in the Ant Design projects collection. The [Ant Design Learning Hub](../00-ant-design-learning-hub/README.md) contains the broader guided course, while this project focuses on browsable component and pattern pages.

**Live site:** [https://01-ant-design-only-complete-project.vercel.app](https://01-ant-design-only-complete-project.vercel.app)

## What is included

- A shared application shell with a responsive header, footer, theme switch, and floating back-to-top button.
- Direct, bookmarkable routes for the home page, foundations, theming, every core component category, component topics, Pro component guides, and practical guides.
- A central `src/data/siteData.json` file for navigation, descriptions, social links, and official references.
- Seven foundations lessons and seven theming lessons. Each lesson explains the topic, shows an example, gives a practice task with its answer, and includes a checklist and common mistake.
- Seventy-three core Ant Design component routes across General, Layout, Navigation, Data Entry, Data Display, Feedback, and Other. Pages include a purpose, an example, a quality checklist, a practice task and answer, and an interactive preview where the topic supports one.
- Six separately labeled Pro Component learning pages for ProLayout, ProForm, ProTable, ProDescriptions, ProList, and EditableProTable. These pages explain the patterns and link to references; this project does not install the separate Pro Components package.
- Six practical guides for form validation, table filtering and pagination, overlays and feedback, responsive composition, localization, and reusable patterns.
- Light and dark themes, Ant Design reset styles, responsive layouts, keyboard-visible focus, and reduced-motion support.
- Lazy-loaded route pages and category-sized component preview modules.

Ant Design's current component overview is the source for the component catalog. It lists List as deprecated and includes Listy as a separate component. The project keeps both routes so learners can compare the legacy component with its current alternative.

## Component categories

- **General:** Button, FloatButton, Icon, Typography
- **Layout:** Divider, Flex, Grid, Layout, Masonry, Space, Splitter
- **Navigation:** Anchor, Breadcrumb, Dropdown, Menu, Pagination, Steps, Tabs
- **Data Entry:** AutoComplete, Cascader, Checkbox, ColorPicker, DatePicker, Form, Input, InputNumber, Mentions, Radio, Rate, Select, Slider, Switch, TimePicker, Transfer, TreeSelect, Upload
- **Data Display:** Avatar, Badge, Calendar, Card, Carousel, Collapse, Descriptions, Empty, Image, List, Listy, Popover, QRCode, Segmented, Statistic, Table, Tag, Timeline, Tooltip, Tour, Tree
- **Feedback:** Alert, Drawer, Message, Modal, Notification, Popconfirm, Progress, Result, Skeleton, Spin, Watermark
- **Other:** Affix, App, BorderBeam, ConfigProvider, Util

## Run locally

From this folder, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Run lint and make a production build with:

```bash
npm run lint
npm run build
npm run preview
```

The production build targets ES2019 and does not generate source maps.

## Screenshots

These screenshots show the home page and representative lessons from the foundations, component, and theming sections. Select an image to view it at full size.

| Home page | Foundation colors |
| --- | --- |
| [<img src="docs/screenshots/home.png" alt="Ant Design Showcase home page" width="420" />](docs/screenshots/home.png) | [<img src="docs/screenshots/foundations-colors.png" alt="Ant Design foundation colors lesson" width="420" />](docs/screenshots/foundations-colors.png) |

| Interactive Button lesson | Runtime theme switching |
| --- | --- |
| [<img src="docs/screenshots/component-button.png" alt="Interactive Ant Design Button lesson" width="420" />](docs/screenshots/component-button.png) | [<img src="docs/screenshots/theming-runtime-theme-switching.png" alt="Runtime theme switching lesson" width="420" />](docs/screenshots/theming-runtime-theme-switching.png) |

## Project structure

```text
src/
  components/       Shared header, footer, loading, scroll, and preview components
  context/          Theme context
  data/             Navigation and lesson content
  hooks/            Shared theme hooks
  pages/            Home, category, component, lesson, and not-found routes
  providers/        Ant Design theme provider
  App.jsx
  AppRoutes.jsx
  main.jsx
  theme.css
  index.css
docs/screenshots/   Home, foundation, component, and theme examples
```

Internal page navigation uses React Router. External links open official documentation and other reference sites. Component previews use local sample data and do not require a production API.

## References

- [Ant Design component overview](https://ant.design/components/overview/)
- [Ant Design design principles](https://ant.design/docs/spec/introduce/)
- [Ant Design theming](https://ant.design/docs/react/customize-theme/)
- [Ant Design GitHub repository](https://github.com/ant-design/ant-design)
