const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authenticateToken");

const {
    createTeam,
    joinTeam
} = require("../controllers/teamController");

// Create a team
router.post("/", authenticateToken, createTeam);

// Join a team
router.post("/:id/join", authenticateToken, joinTeam);

module.exports = router;
