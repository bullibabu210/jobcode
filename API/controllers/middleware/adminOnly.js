// middleware/adminOnly.js

const adminOnly = (req, res, next) => {

  if (!req.user || req.user.role_id !== 1) {
    return res.status(403).json({
      status: 403,
      message: "Only admin allowed"
    });
  }

  next();
};

module.exports = adminOnly;