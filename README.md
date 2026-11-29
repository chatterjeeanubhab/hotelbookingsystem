# Hotel Booking System

This project has a React website and a Node.js API. The API stores destinations
and bookings in PostgreSQL. `db.json` is not used by the deployed app.

## Deploy on Render

Create these three Render resources from this GitHub repository:

### 1. PostgreSQL database

Create a PostgreSQL database in Render. Copy its **Internal Database URL** for
the API service environment variable in the next step. Do not put this URL in
the React app or commit it to Git.

### 2. API web service

Create a Render **Web Service** using this repository:

- Root Directory: leave blank
- Build Command: `npm ci`
- Start Command: `npm run server`
- Environment variable `DATABASE_URL`: the PostgreSQL Internal Database URL
- Environment variable `FRONTEND_URL`: the Static Site URL from step 3

The API creates its tables and inserts the five destination records when it
starts. It does not import old booking records from `db.json`.

### 3. React static site

Create a Render **Static Site** using the same repository:

- Root Directory: leave blank
- Build Command: `npm ci && npm run build`
- Publish Directory: `build`
- Environment variable `REACT_APP_API_URL`: the API service URL, for example
  `https://your-api-name.onrender.com`

After both services are deployed, set `FRONTEND_URL` on the API service to the
Static Site URL and redeploy the API. For React Router routes, add a Render
rewrite from `/*` to `/index.html`.

## Local development

The API requires PostgreSQL. Set `DATABASE_URL` in a local `.env` file to a
PostgreSQL connection string, then run these commands in separate terminals:

```text
npm run server
npm start
```

The local React development server forwards `/api` requests to the API on port
5000. The API initializes the tables and destination records automatically.

Never commit `.env` files, database credentials, or real customer details.
