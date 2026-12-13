
const GamingProfile = require("../models/GamingProfile");

// Create a gaming profile
const createProfile = async (req, res) => {
    try {
        const {
            gamerTag,
            bio,
            games,
            platforms,
            skillLevel,
            availability
        } = req.body;

        // Check required field
        if (!gamerTag || !gamerTag.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please provide a gamer tag."
            });
        }

        // Check whether the user already has a profile
        const existingProfile = await GamingProfile.findOne({
            user: req.userId
        });

        if (existingProfile) {
            return res.status(409).json({
                success: false,
                message: "You already have a gaming profile."
            });
        }

        // Create the profile
        const profile = await GamingProfile.create({
            user: req.userId,
            gamerTag,
            bio,
            games,
            platforms,
            skillLevel,
            availability
        });

        res.status(201).json({
            success: true,
            message: "Gaming profile created successfully.",
            data: profile
        });
    } catch (error) {
        console.error("Profile creation error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to create gaming profile."
        });
    }
};

// Get the logged-in user's gaming profile
const getProfile = async (req, res) => {
    try {
        const profile = await GamingProfile.findOne({
            user: req.userId
        });

        if (!profile) {
            return res.status(404).json({
                success: false,
                message: "Gaming profile not found."
            });
        }

        res.status(200).json({
            success: true,
            data: profile
        });
    } catch (error) {
        console.error("Profile retrieval error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to retrieve gaming profile."
        });
    }
};

module.exports = {
    createProfile,
    getProfile
};
