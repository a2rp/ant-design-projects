# Taskflow - Agile Sprint and Issue Tracker

Taskflow is a multi-route project management workspace built with React, Vite, Ant Design, Express, SQLite, and Socket.IO. It is a local-first demonstration of project planning, issue tracking, sprint workflows, team administration, and live updates.

![Taskflow workspace overview](screenshot.png)

## Vercel deployment

[Open the Taskflow frontend on Vercel](https://08-full-stack-agile-sprint-and-issu.vercel.app). The Vercel project is linked to this folder locally, and the production frontend build is deployed. Vercel Authentication is currently enabled for the deployment.

The Express API, SQLite database, and Socket.IO service are not deployed. API-backed workflows therefore require the local setup below; the Vercel URL currently serves the frontend only.

## Features

- Workspace overview with project health, active sprint progress, assigned issues, and recent activity.
- Project directory with search, status filters, create/edit/archive actions, and progress summaries.
- Issue backlog with issue types, priorities, assignees, sprint assignment, bulk status changes, and filters.
- Sprint planning and a drag-and-drop board for moving issues between workflow stages.
- Issue details with editable status, priority, assignee and due date, plus comments, teammate mentions, and activity history.
- Team directory with member creation and role updates.
- Workspace settings for theme, density, and restoring demo data.
- Light and dark themes, compact density, responsive navigation drawer, and route-aware active navigation.
- Quick navigation with Ctrl+K / Command+K, an onboarding tour, and a demo workspace watermark.
- Inline loading failures with retry actions, useful empty states, and mutation feedback.
- SQLite-backed demo data and Socket.IO updates across open sessions.

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Workspace overview |
| `/projects` | Project directory and project management |
| `/projects/:projectId/backlog` | Issue backlog and bulk actions |
| `/projects/:projectId/board` | Sprint planning and workflow board |
| `/issues/:issueId` | Issue details, comments, and activity |
| `/team` | Workspace members and role management |
| `/settings` | Theme, density, and demo data settings |

## Screenshots

These captures show the main routes and important interactive states.

### Projects and issue work

![Project directory](screenshots/projects.png)

![Create project dialog](screenshots/project-create.png)

![Issue backlog](screenshots/backlog.png)

![Create issue dialog](screenshots/issue-create.png)

### Sprint planning and issue details

![Sprint board](screenshots/sprint-board.png)

![Create sprint dialog](screenshots/sprint-create.png)

![Issue details, comments, and activity](screenshots/issue-details.png)

### Workspace, responsive navigation, and appearance

![Team members and roles](screenshots/team-and-roles.png)

![Workspace settings](screenshots/settings.png)

![Taskflow dark theme](screenshots/dark-theme.png)

![Mobile navigation drawer](screenshots/mobile-navigation.png)

![Guided product tour](screenshots/guided-tour.png)

## Run locally

Use Node.js 22 or newer.

```bash
npm install
npm run dev
```

The Vite app runs at [http://localhost:5173](http://localhost:5173) and the Express API with Socket.IO runs at [http://localhost:3001](http://localhost:3001). The Vite server proxies `/api` and `/socket.io` to the API.

The demo database is created at `data/taskflow.sqlite` and is ignored by Git. To change the API port or database file, set `PORT` and `TASKFLOW_DB_FILE` before starting the API. Set `TASKFLOW_WEB_ORIGIN` when the frontend and API use different origins.

## Checks

```bash
npm run lint
npm run build
```

## API overview

The Express API provides health and workspace bootstrap endpoints, project and sprint management, issue CRUD, issue comments, activity history, team role updates, and a demo reset endpoint. Socket.IO broadcasts project, sprint, issue, comment, team, and reset events to connected clients.

This is a portfolio/demo workspace. It has no authentication or production access-control layer. Its SQLite database is local and should not be treated as a shared or production deployment database.

## Full-stack deployment status

The frontend is deployed on Vercel, but the full-stack app is not yet deployed. A working hosted version needs a hosted API, a persistent database, and a WebSocket-capable service. The static-only Vercel rewrite copied from the starter was removed because it would route API requests to the React page and leave the app non-functional.

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).

## License

[MIT](LICENSE)
