"use strict";
/* Express app for the كوزينة API.
 *
 * Standalone:          node server.js            (listens on PORT)
 * Mounted by a parent: const { app } = require("./server");
 *
 * It never listens when it is required, so the shared Node service can mount
 * the router at /api/kouzina without a second server on the box.
 */

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const routes = require("./routes");

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", true);
app.use(cors({ origin: "*", methods: ["GET", "POST", "PATCH", "OPTIONS"] }));
app.use(express.json({ limit: "100kb" }));

app.use("/api/kouzina", routes);

app.get("/health", (req, res) => {
  res.json({
    ok: mongoose.connection.readyState === 1,
    db: mongoose.connection.name || null,
    service: "kouzina"
  });
});

async function connect(uri) {
  const target = uri || process.env.MONGODB_URI;
  if (!target) throw new Error("MONGODB_URI is not set");
  await mongoose.connect(target, { dbName: process.env.DB_NAME || "kouzina" });
  return mongoose.connection;
}

async function disconnect() {
  await mongoose.disconnect();
}

if (require.main === module) {
  const port = Number(process.env.PORT || 4010);
  connect()
    .then(() => {
      app.listen(port, () => console.log(`[kouzina] api on :${port} (mounted at /api/kouzina)`));
    })
    .catch((error) => {
      console.error("[kouzina] mongo connection failed:", error.message);
      process.exit(1);
    });
}

module.exports = { app, connect, disconnect };
