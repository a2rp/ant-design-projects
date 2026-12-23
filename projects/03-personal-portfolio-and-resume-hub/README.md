# Personal Portfolio & Resume Hub

A responsive single-page portfolio built with React and Ant Design. It presents Ashish Ranjan's selected frontend projects, skills, project milestones, resume, and contact options.

![Portfolio homepage showing the hero section, navigation, and selected-work introduction](docs/screenshots/home.png)

## What it includes

- Responsive header with section navigation, mobile drawer, theme switch, and contact action.
- Light and dark themes, with the selected theme saved in the browser.
- Hero and About sections with resume links.
- Filterable project cards with previews, live demos, and source links.
- Skills and project journey sections.
- Contact form with field validation. Submitting opens a prefilled email draft in the visitor's email app; the website does not send or store form data.
- Responsive layout, visible keyboard focus, and reduced-motion support.

## Run locally

Requirements: Node.js and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To verify a production build, run:

```bash
npm run lint
npm run build
npm run preview
```

## Project structure

```text
src/
  components/   Reusable page sections, header, footer, and contact modal
  data/         Portfolio profile, links, project cards, skills, and milestones
  pages/Home/   Single-page portfolio composition
  theme/        Ant Design theme configuration
public/
  projects/     Portfolio project preview images
  resume.pdf    Downloadable resume
```

## Links

- Email: [ash.ranjan09@gmail.com](mailto:ash.ranjan09@gmail.com)
- Portfolio: [ashishranjan.net](https://www.ashishranjan.net/)
- GitHub: [a2rp](https://github.com/a2rp)
