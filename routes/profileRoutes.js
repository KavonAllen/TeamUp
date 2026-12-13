
const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authenticateToken");

const {
    createProfile,
    getProfile
} = require("../controllers/profileController");

// Create a gaming profile
router.post("/", authenticateToken, createProfile);

// Get the logged-in user's gaming profile
router.get("/me", authenticateToken, getProfile);

module.exports = router;
