
require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");

// Start server after connecting to MongoDB
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`TeamUp server running on port ${PORT}`);
    });
};

startServer();
