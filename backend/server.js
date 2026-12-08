const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;
const frontendDir = path.join(__dirname, "..", "frontend");

// CORS is kept enabled so the API also works if the frontend is opened
// with a simple local web server during development.
app.use(cors());
app.use(express.json({ limit: "20kb" }));

// API routes
app.get("/api/health", (req, res) => {
  res.json({
    message: "Clothes Rescue backend is running successfully!",
    database: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected"
  });
});

app.use("/api/auth", require("./routes/auth"));
app.use("/api/donations", require("./routes/donations"));
app.use("/api/requests", require("./routes/requests"));

// Serve the frontend from the same local Express server.
// This means you only need to start ONE server and then open:
// http://localhost:5000
app.use(express.static(frontendDir));

app.get("/", (req, res) => {
  res.sendFile(path.join(frontendDir, "index.html"));
});

async function startServer() {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("MONGODB_URI is missing from .env");
    }

    if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
      throw new Error("Set a JWT_SECRET of at least 32 characters in .env");
    }

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully!");

    app.listen(PORT, () => {
      console.log(`Clothes Rescue is running at http://localhost:${PORT}`);
      console.log(`Open http://localhost:${PORT} in your browser.`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
