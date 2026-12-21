
const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/teams", require("./routes/teamRoutes"));

// Welcome route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Welcome to the TeamUp API!"
    });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "TeamUp server is running successfully."
    });
});

module.exports = app;
