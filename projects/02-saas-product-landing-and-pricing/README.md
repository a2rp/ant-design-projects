# Taskflow SaaS Landing and Pricing

A responsive, single-page SaaS marketing site built with React, Vite, and Ant Design. The fictional Taskflow product is used to demonstrate a complete landing page, feature presentation, plan comparison, FAQ, and a validated walkthrough request form.

## What the page includes

- A sticky header with section navigation and a mobile drawer menu
- A hero section with a sample project workspace preview
- A responsive feature grid and a three-step workflow explanation
- Starter, Team, and Business pricing cards
- A monthly and annual price display selector
- An expandable FAQ section with answers about the sample interface
- A walkthrough request modal with client-side name, email, and plan validation
- Responsive layouts, visible keyboard focus, and reduced-motion support

This is a front-end learning project. The displayed prices are illustrative. The walkthrough form does not send or store information, and the buttons do not create accounts, subscriptions, or payments.

## Technology

- React 19
- Vite 8
- Ant Design 6
- Ant Design Icons 6
- CSS Modules for component and page styles

## Run locally

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Check the source with ESLint:

```bash
npm run lint
```

Create and preview a production build:

```bash
npm run build
npm run preview
```

## Screenshots and image assets

### Landing page

[<img src="docs/screenshots/home.png" alt="Taskflow landing page with the product hero, workspace preview, and feature introduction" width="840" />](docs/screenshots/home.png)

### Public image assets

| Asset | Preview |
| --- | --- |
| `public/favicon.ico` | [<img src="public/favicon.ico" alt="Taskflow site favicon" width="40" />](public/favicon.ico) |
| `public/logo.png` | [<img src="public/logo.png" alt="Taskflow header logo asset" width="64" />](public/logo.png) |
| `public/preview.png` | [<img src="public/preview.png" alt="Social sharing preview image configured for the project" width="320" />](public/preview.png) |
| `public/profile.png` | [<img src="public/profile.png" alt="Profile image asset included with the project" width="160" />](public/profile.png) |

The profile image is included in `public/` but is not currently used by the landing page.

## Project structure

```text
src/
├── components/
│   ├── DemoRequestModal/
│   ├── FaqSection/
│   ├── FeatureCard/
│   ├── PricingCard/
│   ├── SiteFooter/
│   └── SiteHeader/
├── data/
│   └── siteData.js
├── pages/
│   └── Home/
├── theme/
│   └── themeConfig.js
├── App.jsx
├── index.css
└── main.jsx
```

Page copy, feature details, workflow steps, pricing tiers, FAQ answers, and footer links are kept in `src/data/siteData.js`. Theme tokens are defined in `src/theme/themeConfig.js`.

## License

This project is covered by the parent repository's [MIT License](../../LICENSE).
