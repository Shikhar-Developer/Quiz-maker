const jwt = require('jsonwebtoken');
const User = require('../models/User');

// This middleware checks if a valid JWT token was sent with the request.
// It's used to protect routes like "create quiz" or "submit result" —
// only logged-in users should be able to access them.
const protect = async (req, res, next) => {
    let token;

    // Token is expected in the header as: "Authorization: Bearer <token>"
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];

            // Verify the token using our secret key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach the logged-in user's info to the request (excluding password)
            req.user = await User.findById(decoded.id).select('-password');

            next(); // token is valid, continue to the actual route handler
        } catch (error) {
            res.status(401).json({ message: 'Not authorized, token failed' });
        }
    } else {
        res.status(401).json({ message: 'Not authorized, no token' });
    }
};

module.exports = { protect };