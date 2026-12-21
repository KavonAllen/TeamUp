
const Team = require("../models/Team");

// Create a new team
const createTeam = async (req, res) => {
    try {
        const { name, game, description } = req.body;

        if (!name || !game) {
            return res.status(400).json({
                success: false,
                message: "Team name and game are required."
            });
        }

        const team = await Team.create({
            name,
            game,
            description,
            leader: req.userId,
            members: [req.userId]
        });

        res.status(201).json({
            success: true,
            message: "Team created successfully.",
            data: team
        });
    } catch (error) {
        console.error("Team creation error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to create team."
        });
    }
};

// Join an existing team
const joinTeam = async (req, res) => {
    try {
        const team = await Team.findById(req.params.id);

        if (!team) {
            return res.status(404).json({
                success: false,
                message: "Team not found."
            });
        }

        if (team.members.some(member => member.toString() === req.userId)) {
            return res.status(400).json({
                success: false,
                message: "You are already a member of this team."
            });
        }

        team.members.push(req.userId);
        await team.save();

        res.status(200).json({
            success: true,
            message: "You joined the team successfully.",
            data: team
        });
    } catch (error) {
        console.error("Team joining error:", error);

        res.status(500).json({
            success: false,
            message: "Unable to join team."
        });
    }
};

module.exports = {
    createTeam,
    joinTeam
};
