# L2 Backend

Express API for the Level 2 store. Catalog and purchases are stored in MongoDB Atlas. The React app in `l2-project` calls this API.

## Tech Stack

- **Node.js** with ES modules
- **Express** 5
- **Mongoose** 9
- **MongoDB Atlas**
- **nodemon** for development

## Prerequisites

- **Node.js** 18 or newer
- **npm**
- A MongoDB Atlas cluster, with this machine's IP allowed under **Network Access**

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

- `PORT` — API port, default `4000`
- `MONGODB_URI` — Atlas connection string for the `l2-store` database
- `CORS_ORIGIN` — frontend origin. Use a comma-separated list when you add a deployed site.

`.env` is not committed. `.env.example` shows the variable names only.

Load the slider, products, and sponsors, then start the API:

```bash
npm run seed
npm run dev
```

The API listens on `http://localhost:4000`.

## Scripts

- `npm run dev` — start with nodemon
- `npm run start` — start without nodemon
- `npm run seed` — replace carousel, product, and sponsor documents. Purchases are left as they are.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Server check |
| `GET` | `/api/carousel` | Home slider |
| `GET` | `/api/products` | "The latest" products |
| `GET` | `/api/sponsors` | "Help is here" cards |
| `POST` | `/api/purchases` | Save a purchase. Body: `{ name, email, product }` |
| `GET` | `/api/buyers?page=0&size=5` | Users dashboard, oldest first |
| `GET` | `/api/invoices?page=0&size=5` | Billing list, newest first |
| `GET` | `/api/invoices/top-products` | Top 3 products by purchase count |

List responses look like `{ data, status, message }`. Buyer and invoice lists also include `total`, `page`, and `size`.

## Project Structure

```
l2-backend/
├── src/
│   ├── index.js          # Connect to Atlas and listen
│   ├── app.js            # Routes and CORS
│   ├── config/db.js
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── seed/             # Catalog data and seed script
│   └── middleware/
├── .env.example
└── package.json
```

## Troubleshooting

**Could not connect to any servers in your MongoDB Atlas cluster.** In Atlas, open **Network Access** and add your current IP, or allow `0.0.0.0/0` if a deployed server must connect. Wait a minute, then run `npm run dev` again. Changing `.env` does not restart nodemon by itself.

**Empty home page.** Run `npm run seed` after the API can reach Atlas.
