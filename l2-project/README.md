# L2 Project

React client for the Level 2 store. The home page, users dashboard, and billing dashboard load data from the Express API in `l2-backend`.

## Features

- **Home** — slider, latest products, and sponsors, each loaded from its own API
- **Buy** — saves a purchase through the API
- **Users** — buyers, 5 per page
- **Billing** — invoices, 5 per page, plus the three most-bought products
- **Dark mode** — stored in the browser only

## Tech Stack

- **React** ^19.1.1
- **Vite** ^7.1.7
- **React Router DOM** ^7.9.6
- **Tailwind CSS** ^4.1.17
- **React Toastify** ^11.0.5
- **Lucide React** ^0.553.0
- **ESLint**

## Prerequisites

- **Node.js** 18 or newer
- **npm**
- The API in `l2-backend` running on port 4000

```bash
node --version
npm --version
```

## Setup

From this folder:

```bash
npm install
npm run dev
```

The app is at `http://localhost:5173`.

Start `l2-backend` first and run its seed script. This client calls `http://localhost:4000` unless `VITE_API_URL` is set to another API address.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build in `dist`
- `npm run preview` — serve the production build
- `npm run lint` — ESLint

## Pages

| Path | What it loads |
| --- | --- |
| `/` | `GET /api/carousel`, `GET /api/products`, `GET /api/sponsors`. Buy calls `POST /api/purchases`. |
| `/dashboard/users` | `GET /api/buyers?page=0&size=5` |
| `/dashboard/billing` | `GET /api/invoices?page=0&size=5` and `GET /api/invoices/top-products` |

## Project Structure

```
l2-project/
├── src/
│   ├── components/     # Home sections and shared UI
│   ├── contexts/       # Purchase popup state
│   ├── pages/          # Home, dashboard, users, billing
│   ├── services/       # Calls to l2-backend
│   ├── hooks/          # Dark mode
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── vite.config.js      # Proxies /api to http://localhost:4000
└── package.json
```

## Troubleshooting

If port 5173 is taken:

```bash
npm run dev -- --port 3000
```

If the home page and dashboards are empty, confirm the API is running and that `npm run seed` has been run in `l2-backend`.

If a production build should call a hosted API, set `VITE_API_URL` to that API's origin before `npm run build`.
