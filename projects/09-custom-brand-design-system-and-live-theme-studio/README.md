# A&R Design System Studio

A frontend-only, multi-route Ant Design theme studio for editing design tokens, comparing theme algorithms, previewing components, and saving reusable brand presets.

## Features

- Live Ant Design `ConfigProvider` theme updates with seed and component tokens.
- Light and dark algorithms, plus compact density that can be combined with either mode.
- Theme controls for primary color, border radius, control height, font family, and Button radius.
- Token Explorer for seed values, computed aliases, and component overrides, with search and copy actions.
- Interactive Component Gallery for actions, forms, feedback, and data display.
- Built-in brand presets and local custom presets with apply, rename, delete, import, and export actions.
- Browser-local persistence. Theme settings and saved presets stay in the current browser; there is no backend or account system.
- Responsive multi-route navigation, mobile menu, route-aware active states, and a linked author credit in the footer.

## Routes

| Route | Description |
| --- | --- |
| `/` | Overview of the active theme and token counts. |
| `/studio` | Live theme controls and component preview. |
| `/tokens` | Searchable seed, alias, and component token reference. |
| `/components` | Interactive Ant Design component examples. |
| `/presets` | Built-in presets and browser-local import/export management. |

## Ant Design coverage

- **Theming:** `ConfigProvider`, seed/alias/component tokens, `defaultAlgorithm`, `darkAlgorithm`, `compactAlgorithm`, and `App.useApp()` feedback APIs.
- **Theme editing:** `ColorPicker`, `Form`, `InputNumber`, `Select`, `Segmented`, `Slider`, and `Switch`.
- **Component previews:** `Button`, `Card`, `Input`, `DatePicker`, `Radio`, `Checkbox`, `Rate`, `Alert`, `Badge`, `Progress`, `Modal`, `Dropdown`, `Table`, `Pagination`, `Statistic`, `Descriptions`, `Timeline`, and `Empty`.
- **Navigation and layout:** React Router routes, `NavLink`, responsive Ant Design layout components, and page-level lazy loading.

## Screenshots

### Overview

The overview reflects the active theme and links to each workspace area.

![A&R Design System Studio overview](screenshot.png)

### Live Theme Studio

Edit seed and Button tokens while checking the live Ant Design preview.

![Theme Studio controls and preview](public/screenshots/theme-studio.png)

The provider composes the dark and compact algorithms when both are selected.

![Dark compact Ant Design theme](public/screenshots/dark-compact-theme.png)

### Token Explorer

Search computed aliases and inspect the current seed and component values.

![Searchable token explorer](public/screenshots/token-explorer.png)

### Component Gallery

Explore the action examples, edit form controls, review feedback, and inspect themed data displays.

![Ant Design component gallery](public/screenshots/component-gallery.png)

![Ant Design form controls](public/screenshots/component-forms.png)

![Ant Design feedback components](public/screenshots/component-feedback.png)

![Themed Ant Design modal](public/screenshots/component-feedback-modal.png)

![Ant Design data display components](public/screenshots/component-data.png)

### Theme Presets

Apply built-in themes or manage presets saved in this browser.

![Built-in and saved theme presets](public/screenshots/theme-presets.png)

![A custom preset saved in the browser](public/screenshots/presets-saved.png)

## Run locally

```bash
npm install
npm run dev
```

The development server prints the local URL. To verify the project and create a production build:

```bash
npm run lint
npm run build
```

## Project structure

```text
public/                 Logo, favicon, and social preview
src/components/         Shared navigation, shell, and feedback components
src/design-system/      Theme provider, defaults, and built-in presets
src/pages/              Overview, Studio, Tokens, Gallery, and Presets routes
src/config.js           Site details and route navigation
src/main.jsx            Router, Ant Design reset, and theme provider entry
```

## Deployment

- **Live site:** [Open A&R Design System Studio](https://09-custom-brand-design-system-and-l.vercel.app)
- **Vercel project:** `09-custom-brand-design-system-and-live-theme-studio`
- Vercel Authentication is currently enabled for this deployment.

## License

MIT. See [LICENSE](LICENSE).

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).
