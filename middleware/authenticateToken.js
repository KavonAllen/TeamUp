
const jwt = require("jsonwebtoken");

// Verify the user's authentication token
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.split(" ")[1];

    // Check whether a token was provided
    if (!token) {
        return res.status(401).json({
            success: false,
            message: "Access denied. Authentication token required."
        });
    }

    try {
        // Verify the token using the JWT secret
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach the authenticated user's ID to the request
        req.userId = decoded.id;

        next();
    } catch (error) {
        return res.status(403).json({
            success: false,
            message: "Invalid or expired authentication token."
        });
    }
};

module.exports = authenticateToken;
