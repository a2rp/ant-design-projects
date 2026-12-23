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
