
# Paste App

A small single-page React application for creating, editing, viewing, searching and copying text "pastes". This project was bootstrapped with Vite and uses React + Redux Toolkit with client-side persistence.

This README documents how to run, build and understand the app structure and features.

## Features

- Create new pastes with a title and content.
- Edit an existing paste (the Home page supports editing via a query parameter).
- List pastes with a client-side search filter.
- View a paste on a dedicated route (`/pastes/:id`).
- Delete pastes.
- Copy paste content to clipboard with a toast notification.
- Client-side state managed with Redux Toolkit (pastes are stored in the app state and the app is intended to persist them locally).

## Tech stack

- React 19
- Vite
- Redux Toolkit
- React Router (v7)
- TailwindCSS
- react-hot-toast (notifications)
- lucide-react (icons)
- ESLint

All dependencies and devDependencies are declared in `package.json`.

## Routes

- `/` — Home page: create a paste; if a `pasteId` query parameter is present the form switches to edit mode.
- `/pastes` — List of all pastes with search and actions (Edit, View, Delete, Copy).
- `/pastes/:id` — View a single paste in read-only mode.

These routes are defined in `src/App.jsx` using `createBrowserRouter` + `RouterProvider`.

## Project structure (important files)

- `src/App.jsx` — Router + top-level layout that displays `Navbar` and page components.
- `src/main.jsx` — React entry, Redux `Provider`, and `react-hot-toast`'s `Toaster`.
- `src/store.js` — Redux store configuration.
- `src/components/Home.jsx` — Create / edit paste form and text area.
- `src/components/Paste.jsx` — Paste listing, search, and actions.
- `src/components/ViewPaste.jsx` — Read-only paste view.
- `src/components/Navbar.jsx` — Simple navigation links.
- `redux/pasteSlice.js` — Redux slice that contains actions to add, update and remove pastes (client-side state management).

## Getting started (development)

On Windows (PowerShell), run:

```powershell
npm install
npm run dev
```

Open the URL shown by Vite (usually http://localhost:5173) in your browser.

Available scripts (from `package.json`):

- `dev` — start Vite dev server with HMR
- `build` — build production assets
- `preview` — preview the production build locally
- `lint` — run ESLint across the project

Example build and preview commands:

```powershell
npm run build
npm run preview
```

## Notes on persistence

The UI code shows that pastes are managed via Redux actions (`addToPastes`, `updateToPastes`, `removeFromPastes`). There are comments indicating the intent to store pastes in localStorage — check `redux/pasteSlice.js` to confirm whether localStorage persistence is implemented. If not implemented, you can add a small middleware or use the slice's initial state to hydrate from `localStorage` and save on updates.

## Editing & continuing work

- Add validation to the create/edit form (e.g., require a title or minimum content length).
- Add timestamps formatting in the paste cards.
- Add optional backend persistence (API) if you want to share pastes between devices.

## Linting & formatting

ESLint is configured; run:

```powershell
npm run lint
```

Adjust rules in `eslint.config.js` if you need stricter/looser checks.

## Troubleshooting

- If React or Vite versions cause issues, check `package.json` and update packages with `npm update` or reinstall.
- If the app appears empty, make sure the Redux slice is correctly exporting the reducer and that `src/store.js` imports it (this project wires `paste` reducer into the store by default).

## License

This repository has no specified license. Add one (for example `MIT`) in a `LICENSE` file if you plan to publish.

---

If you want, I can also:

- Add screenshots or a demo GIF to the README
- Verify and document the exact shape of the Redux state by opening `redux/pasteSlice.js`
- Add a short CONTRIBUTING section or deploy instructions (Netlify/Vercel)

If you want any of those, tell me which and I'll update the README accordingly.

