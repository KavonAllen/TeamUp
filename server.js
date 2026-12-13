
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();
const authRoutes = require("./routes/authRoutes");
const profileRoutes = require("./routes/profileRoutes");

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);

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

// Start server after connecting to MongoDB
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`TeamUp server running on port ${PORT}`);
    });
};

startServer();
