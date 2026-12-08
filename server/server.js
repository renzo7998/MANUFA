require("dotenv").config();
require("./async-errors");
const express = require("express");
const cors = require("cors");
const http = require("http");
const path = require("path");

const { UPLOAD_DIR } = require("./uploads");
const realtime = require("./realtime");

const app = express();

app.use(cors({
  origin: "https://renzo7998.github.io"
}));

const server = http.createServer(app);
realtime.attach(server);

const PORT = process.env.PORT || 3000;

// Products carry several photos, so this route accepts a bigger body.
// It must be registered before the general JSON parser below.
app.use("/api/products", express.json({ limit: "16mb" }), require("./routes-products"));

app.use(express.json({ limit: "5mb" }));

const profiles = require("./routes-profiles");
const chat = require("./routes-chat");

app.use("/api/auth", require("./routes-auth"));
app.use("/api/platform", require("./routes-platform"));
app.use("/api/manufacturers", profiles.manufacturers);
app.use("/api/brands", profiles.brands);
app.use("/api/saved", require("./routes-saved"));
app.use("/api/conversations", chat.chat);
app.use("/api/dashboard", chat.dashboard);

// Unknown /api routes return JSON, not an HTML page
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found." });
});

// Uploaded pictures
app.use("/uploads", express.static(UPLOAD_DIR));

// The website itself
app.use(express.static(path.join(__dirname, "..", "public")));

// Catch-all error handler
app.use((err, req, res, next) => {
  if (err.type === "entity.too.large") {
    return res.status(413).json({ error: "That upload is too large. Each picture must be under 2MB." });
  }
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ error: "Invalid request." });
  }
  console.error(err);
  res.status(500).json({ error: "Something went wrong on the server." });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`MANUFA is running on port ${PORT}`);
});
