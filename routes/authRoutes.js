
const express = require("express");
const router = express.Router();

const { registerUser } = require("../controllers/authController");
const { loginUser } = require("../controllers/loginController");

// Register a new user
router.post("/register", registerUser);

// Log in an existing user
router.post("/login", loginUser);

module.exports = router;
