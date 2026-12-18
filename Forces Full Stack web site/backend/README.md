# Backend

## Setup

Use Node.js 22.15 or newer and MongoDB. Create `backend/.env` with:

```text
PORT=5000
MONGO_URI=
CLIENT_URL=http://localhost:5173
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
ADMIN_EMAIL=
ADMIN_PASSWORD=
```

Set both token secrets to long, random values. `ADMIN_EMAIL` and
`ADMIN_PASSWORD` are only needed when creating the first admin account.

```sh
npm install
npm run dev
```

For production, use `npm start`. Create the admin account with
`npm run seed:admin`.

The frontend uses `/api` by default. Its Vite development server proxies API
requests to `http://localhost:5000`; for a separately hosted frontend, set
`VITE_API_BASE_URL` to the backend API base URL (for example,
`https://api.example.com/api`) before building. Set `CLIENT_URL` in the backend
to the frontend's exact origin.

The vacancy fetcher checks the official Army, Navy, and Air Force recruitment
sites at startup and hourly. It tries installed Chrome and Edge first. If
neither is installed, add Playwright's browser for pages that require
JavaScript rendering:

```sh
npx playwright install chromium
```

Automatically detected vacancies remain pending until an admin approves them.
Only active vacancies are returned by `GET /api/vacancies`; an admin can
manually trigger a sync with `POST /api/admin/vacancies/sync` and review the
pending queue in the admin vacancy management page. The login/signup form
keeps its existing force and course choices; registration stores the selected
course as the user's preparation target. Admin access is assigned only to the
seeded server-side admin account.
