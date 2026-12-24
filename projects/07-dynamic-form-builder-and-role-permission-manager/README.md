# 07 - Dynamic Form Builder and Role-Permission Manager

Form & Access Studio is a responsive, multi-route React workspace for building reusable forms and managing role-based access. It uses Ant Design components and stores demo changes in the current browser.

## Screenshots

The root [`screenshot.png`](screenshot.png) shows the workspace overview. These captures cover the main working screens:

| Workflow | Screenshot |
| --- | --- |
| Form library: search, status/category filters, sorting, and template actions | ![Forms library](screenshots/forms.png) |
| Form builder: edit details, configure fields, save a draft, and publish | ![Form builder](screenshots/form-editor.png) |
| Role management: search, review status, and open role records | ![Role management](screenshots/roles.png) |
| Role details: edit status/description and inspect member and access summaries | ![Role details](screenshots/role-details.png) |
| Permission assignment: available and assigned actions for the Form designer role | ![Permission assignment](screenshots/permissions.png) |
| Settings: switch theme and reset browser-local demo data | ![Settings](screenshots/settings.png) |
| Mobile header: hamburger navigation replaces the header theme switch; theme remains available inside the drawer | ![Mobile header](screenshots/mobile-header.png) |

## Routes and features

| Route | What it demonstrates |
| --- | --- |
| `/` | Workspace overview, summary cards, recent activity, and shortcuts into forms and access management. |
| `/forms` | Search, filter, sort, paginate, duplicate, and remove saved form templates. |
| `/forms/new` | Create a form with repeatable fields, reorder/remove controls, and field-specific settings. |
| `/forms/:formId` | Edit and publish a form, then open a live preview drawer and try its controls. |
| `/roles` | Search and manage roles, create role records, and open role details. |
| `/roles/:roleId` | Review role members and assigned permissions, then update the role details. |
| `/permissions` | Assign permissions with Ant Design Transfer or a hierarchical Tree; narrow the list by group and save assignments to a role. |
| `/settings` | Switch between light and dark themes and restore the demo data. |

### Ant Design coverage

The UI demonstrates `Layout`, `Menu`, `Drawer`, `Card`, `Table`, `Form`, `Form.List`, `Input`, `InputNumber`, `Select`, `AutoComplete`, `Switch`, `Slider`, `Rate`, `DatePicker`, `Upload`, `Transfer`, `Tree`, `TreeSelect`, `Tabs`, `Tag`, `Statistic`, `Descriptions`, `Progress`, `Empty`, `Result`, `Popconfirm`, `Modal`, `message`, and `ConfigProvider` theming.

## Demo data and limits

This is a front-end learning demo. Forms, roles, permission assignments, theme preference, and resettable sample records are stored in browser local storage. It has no sign-in, backend, file upload service, or shared database. The seeded people, roles, and business data are fictional.

## Run locally

```bash
npm install
npm run dev
```

Run `npm run lint` and `npm run build` from this directory to check the source and create a production build.

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).
