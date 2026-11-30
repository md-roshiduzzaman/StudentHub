# StudentHub

A responsive Student Management SPA built with React, Vite, Tailwind CSS v4, React Router, and reusable shadcn/ui-inspired components.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

## Features

- Dashboard statistics and recent student registrations
- Student directory with search and department filtering
- Add and edit student forms with controlled inputs and validation
- Delete student records
- LocalStorage persistence
- React Router navigation
- Responsive sidebar and mobile navigation

## Main React concepts demonstrated

- `useState`: stores student data, form fields, search query, and filter state.
- `useEffect`: loads saved students from LocalStorage and saves updates.
- Props and children: reusable `StatCard`, `Card`, `Button`, `PageHeader`, and layout components.
- Controlled inputs: each form field uses a React state value and `onChange`.
- React Router: routes for Dashboard, Students, Add Student, Edit Student, and About.

## Note

The project uses browser LocalStorage, so student records are saved in the current browser on the current device. This is a learning project, not a secure production database.
