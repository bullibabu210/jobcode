
const jwt = require('jsonwebtoken');

const authUser = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({
                success: false,
                message: 'Authorization token missing. Please log in.'
            });
        }

        const token = authHeader.split(' ')[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

        // Support both existing and updated token payloads
        const userId = decoded.user_id || decoded.id;

        if (!userId) {
            return res.status(401).json({
                success: false,
                message: 'Invalid candidate authentication token.'
            });
        }

        req.user = {
            user_id: userId,
            id: userId
        };

        next();

    } catch (err) {
        console.error('USER JWT VERIFY ERROR:', err.message);

        return res.status(401).json({
            success: false,
            message: 'Invalid or expired token. Please log in again.'
        });
    }
};

module.exports = authUser;
