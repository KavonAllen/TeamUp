
const User = require("../models/User");

// Register a new user
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Check required fields
        if (!username || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide a username, email, and password."
            });
        }

        // Validate username
        if (username.trim().length < 3) {
            return res.status(400).json({
                success: false,
                message: "Username must be at least 3 characters long."
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid email address."
            });
        }

        // Validate password
        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters long."
            });
        }

        // Check whether account already exists
        const existingUser = await User.findOne({
            $or: [
                { username: username.trim() },
                { email: email.trim().toLowerCase() }
            ]
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Username or email is already registered."
            });
        }

        // Create user
        const user = await User.create({
            username: username.trim(),
            email: email.trim().toLowerCase(),
            password
        });

        res.status(201).json({
            success: true,
            message: "User registered successfully.",
            data: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });
    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to register user."
        });
    }
};

module.exports = { registerUser };
