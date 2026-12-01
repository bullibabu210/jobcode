const jwt = require('jsonwebtoken');

const authRecruiter = (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

    // 🔒 Check header exists
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        status: 401,
        message: 'Authorization token missing'
      });
    }

    const token = authHeader.split(' ')[1];

    // 🔒 Verify token
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    // 🔥 Attach structured user object
    req.user = {
      recruit_id: decoded.recruit_id,
      com_id: decoded.com_id,
      role_id: decoded.role_id
    };

    next();

  } catch (err) {
    console.error('JWT VERIFY ERROR:', err.message);

    return res.status(401).json({
      status: 401,
      message: 'Invalid or expired token'
    });
  }
};

module.exports = authRecruiter;