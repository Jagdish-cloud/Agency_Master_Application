# Mudhro Private Admin Frontend

React 19 + Vite + Tailwind v4 + shadcn-style admin UI for the private Mudhro admin backend.

## Setup

1. Copy `.env.example` to `.env` if you need to override `VITE_API_BASE_URL`.
2. Install and run:

   ```bash
   npm install
   npm run dev
   ```

The dev server binds to `http://127.0.0.1:5174` to keep the app private. The backend at `http://127.0.0.1:4100` must be running.

## Pages

- `/` — Dashboard (stats)
- `/organizations` — list (search + pagination)
- `/organizations/new` — create form
- `/organizations/:id` — detail (tabs: Details / Admins / Contacts)
- `/organizations/:id/edit` — edit form

## Notes

- No login — there are no `/sign-in` or `/register` routes.
- Forms use `react-hook-form` + `zod` (resolver) with the same validation regex as the backend.
- API errors from the backend (including zod validation errors) are surfaced via `ErrorAlert`.
