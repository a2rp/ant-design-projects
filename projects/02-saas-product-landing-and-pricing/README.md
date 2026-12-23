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

### Pricing selector

The billing control switches between the monthly prices and the lower annual monthly-equivalent prices.

| Monthly billing | Annual billing |
| --- | --- |
| [<img src="docs/screenshots/pricing-monthly.png" alt="Pricing cards with monthly prices selected" width="420" />](docs/screenshots/pricing-monthly.png) | [<img src="docs/screenshots/pricing-annual.png" alt="Pricing cards with annual billing selected and lower prices" width="420" />](docs/screenshots/pricing-annual.png) |

### Walkthrough request form

The modal validates required name and email fields, then shows an on-page confirmation. The demo does not send or store the entered details.

| Request form | Plan preselected from a pricing card |
| --- | --- |
| [<img src="docs/screenshots/walkthrough-form.png" alt="Walkthrough request form with name, email, and plan fields" width="420" />](docs/screenshots/walkthrough-form.png) | [<img src="docs/screenshots/walkthrough-team-plan.png" alt="Walkthrough form with Team preselected after choosing its pricing card" width="420" />](docs/screenshots/walkthrough-team-plan.png) |

| Required-field validation | Successful submission feedback |
| --- | --- |
| [<img src="docs/screenshots/walkthrough-validation.png" alt="Walkthrough form showing required name and email validation messages" width="420" />](docs/screenshots/walkthrough-validation.png) | [<img src="docs/screenshots/walkthrough-confirmation.png" alt="Success notification after submitting the walkthrough demonstration form" width="420" />](docs/screenshots/walkthrough-confirmation.png) |

### FAQ and mobile navigation

| Expanded FAQ answer | Mobile navigation drawer |
| --- | --- |
| [<img src="docs/screenshots/faq-expanded.png" alt="FAQ section with an answer expanded" width="420" />](docs/screenshots/faq-expanded.png) | [<img src="docs/screenshots/mobile-navigation.png" alt="Taskflow mobile navigation drawer with page links and request button" width="220" />](docs/screenshots/mobile-navigation.png) |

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
