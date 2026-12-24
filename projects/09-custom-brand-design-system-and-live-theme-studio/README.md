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

## License

MIT. See [LICENSE](LICENSE).

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).
