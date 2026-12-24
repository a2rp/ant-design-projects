# Taskflow - Agile Sprint and Issue Tracker

Taskflow is a frontend-only, multi-route project management demo built with React, Vite, and Ant Design. It demonstrates project planning, issue tracking, sprint workflows, team administration, and browser-local data persistence.

![Taskflow workspace overview](screenshot.png)

## Live demo

[Open Taskflow on Vercel](https://08-full-stack-agile-sprint-and-issu.vercel.app). Vercel Authentication is enabled for this deployment.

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
- Demo changes persist in browser local storage and sync across open tabs.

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

Vite serves the app at [http://localhost:5173](http://localhost:5173). Project, issue, sprint, comment, team, and activity changes are stored in this browser only. They do not sync between devices or browser profiles.

## Checks

```bash
npm run lint
npm run build
```

## Data and access

This is a frontend demo with no server, database, login, or email delivery. Data stays in browser storage and can be restored from Settings. Vercel Authentication currently gates the hosted demo URL.

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).

## License

[MIT](LICENSE)
