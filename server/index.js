require("dotenv").config();

const cors = require("cors");
const express = require("express");
const { Pool } = require("pg");

const app = express();
const port = Number(process.env.PORT) || 5000;
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""));

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set before starting the API.");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.NODE_ENV === "production"
      ? { rejectUnauthorized: false }
      : undefined,
});

const places = [
  {
    id: "1",
    image: "/images/coorg.jpg",
    placeName: "coorg",
    description:
      "Karnataka hill district famed for coffee estates, rainforests, the Kaveri's origin, adventure trails, and Kodava heritage.",
  },
  {
    id: "2",
    image: "/images/dal-lake.jpg",
    placeName: "Dal Lake",
    description:
      "A scenic lake in Srinagar, known for its houseboats, shikara rides, floating gardens, and views of the surrounding mountains.",
  },
  {
    id: "3",
    image: "/images/goa.jpg",
    placeName: "Goa",
    description:
      "A coastal destination known for its beaches, Portuguese-influenced heritage, lively markets, and local cuisine.",
  },
  {
    id: "4",
    image: "/images/manali.jpg",
    placeName: "Manali",
    description:
      "A Himalayan town in Himachal Pradesh known for mountain scenery, outdoor adventures, and nearby valleys.",
  },
  {
    id: "5",
    image: "/images/meghalaya.jpg",
    placeName: "Meghalaya",
    description:
      "A northeastern Indian state known for its green hills, waterfalls, caves, and living root bridges.",
  },
];

const asyncRoute = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("This website is not allowed to access the API."));
    },
  }),
);
app.use(express.json({ limit: "10kb" }));

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS places (
      id TEXT PRIMARY KEY,
      image TEXT NOT NULL,
      place_name TEXT NOT NULL,
      description TEXT NOT NULL
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      place_id TEXT NOT NULL REFERENCES places(id),
      name TEXT NOT NULL,
      phoneno TEXT NOT NULL,
      email TEXT NOT NULL,
      booking_date DATE NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);

  for (const place of places) {
    await pool.query(
      `INSERT INTO places (id, image, place_name, description)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (id) DO NOTHING`,
      [place.id, place.image, place.placeName, place.description],
    );
  }
}

app.get(
  "/api/health",
  asyncRoute(async (_req, res) => {
    await pool.query("SELECT 1");
    res.json({ status: "ok" });
  }),
);

app.get(
  "/api/places",
  asyncRoute(async (_req, res) => {
    const result = await pool.query(
      `SELECT id, image, place_name AS "placeName", description
       FROM places
       ORDER BY id`,
    );
    res.json(result.rows);
  }),
);

app.get(
  "/api/places/:id",
  asyncRoute(async (req, res) => {
    const result = await pool.query(
      `SELECT id, image, place_name AS "placeName", description
       FROM places
       WHERE id = $1`,
      [req.params.id],
    );

    if (result.rowCount === 0) {
      res.status(404).json({ error: "Place not found." });
      return;
    }

    res.json(result.rows[0]);
  }),
);

app.post(
  "/api/register",
  asyncRoute(async (req, res) => {
    const { name, phoneno, email, date, placeId } = req.body || {};
    const bookingName = typeof name === "string" ? name.trim() : "";
    const phone = typeof phoneno === "string" ? phoneno.trim() : "";
    const bookingEmail = typeof email === "string" ? email.trim() : "";
    const bookingDate = typeof date === "string" ? date : "";

    if (bookingName.length < 3 || bookingName.length > 100) {
      res.status(400).json({ error: "Enter a name between 3 and 100 characters." });
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      res.status(400).json({ error: "Enter a valid 10-digit phone number." });
      return;
    }
    if (
      bookingEmail.length > 254 ||
      !/^[\w.-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(bookingEmail)
    ) {
      res.status(400).json({ error: "Enter a valid email address." });
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(bookingDate)) {
      res.status(400).json({ error: "Choose a valid future date." });
      return;
    }

    const parsedDate = new Date(`${bookingDate}T00:00:00.000Z`);
    const today = new Date().toISOString().slice(0, 10);
    if (
      Number.isNaN(parsedDate.getTime()) ||
      parsedDate.toISOString().slice(0, 10) !== bookingDate ||
      bookingDate <= today
    ) {
      res.status(400).json({ error: "Choose a valid future date." });
      return;
    }
    if (typeof placeId !== "string") {
      res.status(400).json({ error: "Choose a place before booking." });
      return;
    }

    const placeResult = await pool.query("SELECT id FROM places WHERE id = $1", [
      placeId,
    ]);
    if (placeResult.rowCount === 0) {
      res.status(404).json({ error: "Place not found." });
      return;
    }

    const result = await pool.query(
      `INSERT INTO bookings (place_id, name, phoneno, email, booking_date)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [placeId, bookingName, phone, bookingEmail, bookingDate],
    );

    res.status(201).json({ id: result.rows[0].id, message: "Booking created." });
  }),
);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "Something went wrong. Please try again." });
});

async function start() {
  await initializeDatabase();
  app.listen(port, "0.0.0.0", () => {
    console.log(`API listening on port ${port}`);
  });
}

start().catch((error) => {
  console.error("Could not start the API:", error);
  process.exitCode = 1;
});
