const requireRole = (allowedRoles) => {
    return (req, res, next) => {
        const user = req.user;

        if (!user || !user.role) {
            return res.status(403).json({ error: "Forbidden: User role not found." });
        }

        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({ error: "Forbidden: You do not have permission to perform this action." });
        }

        next();
    };
};

module.exports = requireRole;