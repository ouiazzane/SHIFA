const jwt = require('jsonwebtoken');

const authMiddleware = (roleRequis) => {
  return (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Token manquant" });
    }

    const token = authHeader.split(" ")[1];

    try {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "fallback_secret"
      );

      // 🔥 IMPORTANT
      req.user = {
        id: decoded.id,
        role: decoded.role,
      };

      console.log("✅ USER AUTH:", req.user);

      if (roleRequis) {
        const roles = Array.isArray(roleRequis)
          ? roleRequis
          : [roleRequis];

        if (!roles.includes(req.user.role)) {
          return res.status(403).json({ error: "Role not allowed" });
        }
      }

      next();
    } catch (err) {
      console.log("❌ JWT ERROR:", err.message);
      return res.status(401).json({ error: "Token invalide" });
    }
  };
};

module.exports = authMiddleware;

