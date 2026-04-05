# Finance Data Processing Backend

This project is a clean Express + MongoDB backend that models financial records, roles, and a dashboard summary surface. It focuses on separating validation, access control, and aggregation logic so the frontend can rely on predictable APIs.

## Getting started

1. Copy `.env.example` to `.env` and fill in your MongoDB URI plus a JWT secret.
2. Define `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The server seeds an admin user at startup only if that email does not already exist; delete or promote the existing user before restarting if you need to rebuild the seeded admin.
3. Run `npm install` and `npm start`. The server listens on `PORT` (defaults to `4000`).

## Key concepts

- **Roles**: `viewer`, `analyst`, `admin`. Viewers/analysts can read records and summaries; only admins can create/update/delete records or manage users.
- **Access control**: JWT-based auth plus role-guarding middleware on every protected route.
- **Validation**: Joi schemas clean and normalize incoming payloads (query/body).
- **Aggregation**: The summary route returns totals, category breakdowns, recent activity, and monthly trends in one call.

## API sketch

### Authentication

- `POST /api/auth/register` – open registration defaults to `viewer`.
- `POST /api/auth/login` – returns a `token` plus public user info. Use the seeded admin credentials to retrieve an admin token so you can exercise protected routes.

### Records (JWT + `viewer`+)

- `GET /api/records` – filters: `type`, `category`, `startDate`, `endDate`, plus pagination.
- `GET /api/records/:recordId`
- `POST /api/records` – admin-only; body requires `amount`, `type`, `category`, plus optional `date` and `notes`.
- `PUT /api/records/:recordId` – admin-only partial updates.
- `DELETE /api/records/:recordId` – admin-only.

### Summary (JWT + `viewer`+)

- `GET /api/summary` – returns `{ totalIncome, totalExpenses, netBalance, categoryTotals, monthlyTrend, recentActivity }`.

### User management (admin-only)

- `GET /api/users` – list all users without passwords.
- `PATCH /api/users/:userId/role` – change a user’s role (`viewer|analyst|admin`); body `{ role: "admin" }`.
- `PATCH /api/users/:userId/status` – change status (`active|inactive`); body `{ status: "inactive" }`.

## Error handling

Routes bubble Joi validation or business rule failures to a shared error handler that returns `{ message, details? }` with the appropriate HTTP status code.

## Assumptions

- MongoDB is reachable via `MONGO_URI`.
- Authentication is JWT-based and stateless.
- Each financial record keeps auditing metadata (`createdBy`, timestamps).

## Environment example

See `.env.example` for the full list of variables that control the server behavior.

## Testing notes

- Use the seeded admin credentials (`ADMIN_EMAIL`, `ADMIN_PASSWORD`) to get an admin token before calling admin-only routes. If that email already exists as a viewer, delete/convert the user before restarting so the seeder can recreate an admin.
- Register new accounts normally (they become viewers) and promote them via `PATCH /api/users/:userId/role` once you have an admin token.
- Sample curl commands:
  - **Login as seeded admin**
    ```bash
    curl -X POST http://localhost:4000/api/auth/login \
      -H "Content-Type: application/json" \
      -d '{"email":"combatsurvival25@gmail.com","password":"Admin@123"}'
    ```
  - **Promote a viewer to admin**
    ```bash
    curl -X PATCH http://localhost:4000/api/users/<userId>/role \
      -H "Authorization: Bearer <admin-token>" \
      -H "Content-Type: application/json" \
      -d '{"role":"admin"}'
    ```
  - **Create a record**
    ```bash
    curl -X POST http://localhost:4000/api/records \
      -H "Authorization: Bearer <admin-token>" \
      -H "Content-Type: application/json" \
      -d '{"amount":2500,"type":"income","category":"Consulting","date":"2026-04-05","notes":"April retainer"}'
    ```
