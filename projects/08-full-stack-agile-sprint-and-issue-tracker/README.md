# Basic Structure - Multipage React Router

A reusable multipage React starter built with Vite, React Router, and CSS Modules. Designed to provide a clean, scalable foundation for modern React applications.

## Features

- React Router navigation
- Lazy-loaded pages with Suspense
- Responsive header and footer
- Mobile navigation menu
- Sticky header with scroll direction detection
- Automatic scroll to top on navigation
- Floating back-to-top button
- Dynamic document titles
- Centralized application configuration
- Global CSS reset and theme variables
- Nested CSS Modules
- Custom loading component
- Error boundary
- Custom 404 page
- Basic SEO and social media metadata
- Vercel deployment configuration

## Tech Stack

- React
- Vite
- React Router
- React Icons
- CSS Modules
- ESLint

## Getting Started

```bash
git clone https://github.com/a2rp/basic_structure_multipage_react_router.git
cd basic_structure_multipage_react_router
npm install
npm run dev
```

## Available Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `npm run dev`     | Start development server |
| `npm run build`   | Create production build  |
| `npm run preview` | Preview production build |
| `npm run lint`    | Run ESLint               |

## Project Structure

```text
public/
├── favicon.ico
├── logo.png
└── preview.png

src/
├── components/
│   ├── documentTitle/
│   ├── errorBoundary/
│   ├── footer/
│   ├── goTop/
│   ├── header/
│   ├── loading/
│   └── scrollToTop/
├── pages/
│   ├── home/
│   ├── about/
│   ├── services/
│   ├── contact/
│   └── notFound/
├── App.jsx
├── App.module.css
├── AppRoutes.jsx
├── config.js
├── index.css
├── main.jsx
└── theme.css
```

## Customization

- `config.js` - Application settings, navigation, assets, and developer information.
- `theme.css` - Global design variables.
- `index.css` - Global styles and CSS reset.
- `AppRoutes.jsx` - Page components and route registration.
- `public/` - Logo, favicon, and social media preview.

## Deployment

The project is configured for deployment on Vercel, including SPA rewrites for React Router.

## License

This project is licensed under the MIT License.

## Author

Developed by [Ashish Ranjan](https://www.ashishranjan.net).

## Links

- [Portfolio](https://www.ashishranjan.net)
- [GitHub](https://github.com/a2rp)
- [Repositories](https://github.com/a2rp?tab=repositories)
- [CodePen](https://codepen.io/ash1198)
- [LinkedIn](https://www.linkedin.com/in/aashishranjan)
- [Facebook](https://www.facebook.com/theash.ashish)
- [YouTube](https://www.youtube.com/@ashishranjan-ashz)

## Support

- [Support Page](https://a2rp-donation-page.netlify.app)
- [Buy Me a Coffee](https://buymeacoffee.com/a2rp)
- [Patreon](https://www.patreon.com/a2rp)
