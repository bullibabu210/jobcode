const jwt = require('jsonwebtoken');

function generateRecruiterToken(payload, isAccessToken = true) {
  const secret = isAccessToken
    ? process.env.RECRUITER_JWT_ACCESS_SECRET
    : process.env.RECRUITER_JWT_REFRESH_SECRET;

  return jwt.sign(payload, secret, {
    expiresIn: isAccessToken ? '2h' : '14d'
  });
}

module.exports = { generateRecruiterToken };