# 07 - Dynamic Form Builder and Role-Permission Manager

Form & Access Studio is a multi-route React application planned around Ant Design. It will let users build reusable forms, organize roles, and assign permissions in a responsive admin workspace.

## Demo scope

This is a front-end demonstration. Example forms, roles, and permission changes will be stored in the current browser's local storage. It has no sign-in, backend, or shared database. Reset controls will restore the sample data.

## Planned routes

- `/` - workspace overview
- `/forms` - browse and manage form templates
- `/forms/new` - create a form
- `/forms/:formId` - edit and preview a form
- `/roles` - browse and manage roles
- `/roles/:roleId` - edit a role and its members
- `/permissions` - browse and assign permissions
- `/settings` - appearance and demo data controls

## Development

```bash
npm install
npm run dev
```

Run `npm run lint` for ESLint and `npm run build` for a production build.

## Project status

The React Router starter has been copied into this folder. The application pages and Ant Design workflows are being built in steps; screenshots and a live demo link will be added when they are ready.

## Author

Built by [Ashish Ranjan](https://www.ashishranjan.net).
