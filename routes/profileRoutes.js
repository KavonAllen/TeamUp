
const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authenticateToken");

const {
    createProfile,
    getProfile,
    searchPlayers
} = require("../controllers/profileController");

// Create a gaming profile
router.post("/", authenticateToken, createProfile);

// Get the logged-in user's gaming profile
router.get("/me", authenticateToken, getProfile);

// Search for other gaming players
router.get("/search", authenticateToken, searchPlayers);

module.exports = router;
