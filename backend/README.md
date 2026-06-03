# Mudhro Private Admin Backend

Localhost-only Node + Express + TypeScript backend that exposes CRUD APIs over the existing Mudhro Agency Postgres database. **No authentication** — privacy is enforced by binding to `127.0.0.1` only.

## Setup

1. Copy `.env.example` to `.env` and adjust `DATABASE_URL` if needed.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the dev server (binds to `127.0.0.1:4100`):

   ```bash
   npm run dev
   ```

## Endpoints

| Method | Path                                         | Description                       |
| ------ | -------------------------------------------- | --------------------------------- |
| GET    | `/health`                                    | Liveness probe                    |
| GET    | `/api/stats`                                 | Counts of orgs / admins / contacts |
| GET    | `/api/organizations?search=&page=&pageSize=` | List organizations (paginated)    |
| POST   | `/api/organizations`                         | Create organization               |
| GET    | `/api/organizations/:id`                     | Get organization with admins + contacts |
| PATCH  | `/api/organizations/:id`                     | Update organization               |
| DELETE | `/api/organizations/:id`                     | Delete organization (cascades)    |
| GET    | `/api/organizations/:orgId/admins`           | List admins for org               |
| POST   | `/api/organizations/:orgId/admins`           | Create admin under org            |
| PATCH  | `/api/admins/:id`                            | Update admin (password optional)  |
| DELETE | `/api/admins/:id`                            | Delete admin                      |
| GET    | `/api/organizations/:orgId/contacts`         | List contacts for org             |
| POST   | `/api/organizations/:orgId/contacts`         | Create contact under org          |
| PATCH  | `/api/contacts/:id`                          | Update contact                    |
| DELETE | `/api/contacts/:id`                          | Delete contact                    |

## Notes

- Uses the same Postgres tables as the existing `Mudhro Agency Backend`: `organizations`, `organization_admins`, `organization_contact_persons`. **No schema changes** required.
- Passwords are hashed with `bcryptjs`.
- All inputs are validated with `zod` (PAN/GST/Indian mobile regex reused from the existing app).
- CORS is locked to `http://localhost:5174` (the new private frontend dev port).
