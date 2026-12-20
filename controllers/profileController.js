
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
// Search for other gaming profiles
const searchPlayers = async (req, res) => {
    try {
        const { gamerTag, game, platform, skillLevel } = req.query;

        // Build search filters
        const filters = {
            user: { $ne: req.userId }
        };

        if (gamerTag) {
            filters.gamerTag = {
                $regex: gamerTag,
                $options: "i"
            };
        }

        if (game) {
            filters.games = {
                $regex: game,
                $options: "i"
            };
        }

        if (platform) {
            filters.platforms = {
                $regex: platform,
                $options: "i"
            };
        }

        if (skillLevel) {
            filters.skillLevel = skillLevel;
        }

        const players = await GamingProfile.find(filters)
            .select("-__v")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: players.length,
            data: players
        });
    } catch (error) {
        console.error("Player search error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to search for players."
        });
    }
};
module.exports = {
    createProfile,
    getProfile,
    searchPlayers
};
