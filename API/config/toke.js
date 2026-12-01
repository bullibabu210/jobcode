const jwt = require('jsonwebtoken');

function generateToken(payload, isAccessToken = true) {

    const secret = isAccessToken
        ? process.env.JWT_ACCESS_SECRET
        : process.env.JWT_REFRESH_SECRET;

    if (!secret) {
        throw new Error('JWT secret is not configured.');
    }

    return jwt.sign(
        payload,
        secret,
        {
            expiresIn: isAccessToken ? '2h' : '14d'
        }
    );
}

module.exports = {
    generateToken
};