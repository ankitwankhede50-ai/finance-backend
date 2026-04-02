// simple role-based access check

const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    const userRole = req.headers.role; // taking role from request header

    // if role is missing
    if (!userRole) {
      return res.status(400).json({
        message: 'User role not provided'
      });
    }

    // if role is not allowed
    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        message: 'Access denied for this role'
      });
    }

    // role is valid → proceed
    next();
  };
};

module.exports = checkRole;


