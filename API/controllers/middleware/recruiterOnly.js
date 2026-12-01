const recruiterOnly = (req, res, next) => {

  if (!req.user || req.user.role_id !== 2) {
    return res.status(403).json({
      status: 403,
      message: "Only recruiter allowed"
    });
  }

  next();
};

module.exports = recruiterOnly;