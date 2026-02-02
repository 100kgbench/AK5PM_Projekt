import "dotenv/config";
import express from "express";
import cors from "cors";

const app = express();


app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: [
    'Content-Type',
    'Authorization',
    'Accept',
    'ngrok-skip-browser-warning'
  ],
  optionsSuccessStatus: 204,
  maxAge: 86400,
}));


app.options('*', cors());

app.use(express.json());

const port = process.env.PORT || 3001;

app.get("/health", (req, res) => res.json({ ok: true }));

app.get("/api/public/activity", async (req, res) => {
  try {
    const r = await fetch("https://bored-api.appbrewery.com/random", {
      headers: { accept: "application/json" },
    });

    if (!r.ok) {
      return res.status(502).json({
        error: "Upstream failed",
        status: r.status,
        source: "bored-api.appbrewery.com",
      });
    }

    const data = await r.json();

    res.json({
      activity: data.activity,
      type: data.type,
      participants: data.participants,
      source: "bored-api.appbrewery.com",
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(port, () => {
  console.log(`Activity API running on http://localhost:${port}`);
});
