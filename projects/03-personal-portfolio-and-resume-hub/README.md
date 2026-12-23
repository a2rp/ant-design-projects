# Personal Portfolio & Resume Hub

A responsive single-page portfolio built with React and Ant Design. It presents Ashish Ranjan's selected frontend projects, skills, project milestones, resume, and contact options.

![Portfolio homepage showing the hero section, navigation, and selected-work introduction](docs/screenshots/home.png)

## Full page

This tall capture shows the complete page order from the sticky header through the footer.

![Full-page portfolio overview with hero, about, projects, skills, journey, contact, and footer sections](docs/screenshots/full-page.png)

## Section screenshots

| Section | Screenshot | Section | Screenshot |
| --- | --- | --- | --- |
| Header and hero | <img src="docs/screenshots/home-detail.png" width="420" alt="Header and portfolio hero section" /> | About | <img src="docs/screenshots/about.png" width="420" alt="About section with profile summary and resume link" /> |
| Projects | <img src="docs/screenshots/projects.png" width="420" alt="Project cards and category filter" /> | Skills | <img src="docs/screenshots/skills.png" width="420" alt="Grouped frontend skills" /> |
| Journey | <img src="docs/screenshots/journey.png" width="420" alt="Project milestones timeline" /> | Contact and footer | <img src="docs/screenshots/contact.png" width="420" alt="Contact section and footer links" /> |

## Interactive features

| Feature | Screenshot |
| --- | --- |
| Light and dark theme toggle | <img src="docs/screenshots/dark-theme.png" width="640" alt="Portfolio using the dark theme" /> |
| Project category filter showing Learning projects | <img src="docs/screenshots/project-filter-learning.png" width="640" alt="Learning category selected with matching project card" /> |
| Contact form opened from the contact action | <img src="docs/screenshots/contact-form.png" width="640" alt="Contact form modal with name, email, and message fields" /> |
| Required-field validation shown after submitting the empty form | <img src="docs/screenshots/contact-validation.png" width="640" alt="Contact form showing required-field validation errors" /> |
| Responsive mobile navigation drawer | <img src="docs/screenshots/mobile-navigation.png" width="320" alt="Portfolio navigation drawer on a mobile viewport" /> |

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
  favicon.ico   Browser tab icon
  logo.png      Site brand mark
  preview.png   Social sharing image
  profile.png   About-section profile mark
  resume.pdf    Downloadable resume
```

## Links

- Live site: [03-personal-portfolio-and-resume-hu.vercel.app](https://03-personal-portfolio-and-resume-hu.vercel.app)
- Email: [ash.ranjan09@gmail.com](mailto:ash.ranjan09@gmail.com)
- Portfolio: [ashishranjan.net](https://www.ashishranjan.net/)
- GitHub: [a2rp](https://github.com/a2rp)
