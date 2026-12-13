
const mongoose = require("mongoose");

const gamingProfileSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },
        gamerTag: {
            type: String,
            required: true,
            trim: true
        },
        bio: {
            type: String,
            trim: true,
            maxlength: 300,
            default: ""
        },
        games: {
            type: [String],
            default: []
        },
        platforms: {
            type: [String],
            default: []
        },
        skillLevel: {
            type: String,
            enum: ["Beginner", "Intermediate", "Advanced", "Expert"],
            default: "Beginner"
        },
        availability: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("GamingProfile", gamingProfileSchema);
