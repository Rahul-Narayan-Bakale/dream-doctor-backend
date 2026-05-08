const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

const protect = async (req, res, next) => {
    let token;

    // Check if the request has a Bearer token in the headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1]; // Get just the token string

            // Crack open the token to read the payload
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find the admin in the database
            const admin = await Admin.findById(decoded.id);

            if (!admin) {
                return res.status(401).json({ message: "Not authorized, user not found" });
            }

            // CRITICAL CHECK: Does the token's session match the database's active session?
            // If someone else logged in, admin.activeSession changed, and this will fail!
            if (decoded.sessionId !== admin.activeSession) {
                return res.status(401).json({ message: "Session expired. You logged in from another device." });
            }

            // Success! Attach admin to the request and move to the next function
            req.admin = admin;
            next();
        } catch (error) {
            return res.status(401).json({ message: "Not authorized, token failed" });
        }
    } else {
        return res.status(401).json({ message: "Not authorized, no token provided" });
    }
};

module.exports = { protect };