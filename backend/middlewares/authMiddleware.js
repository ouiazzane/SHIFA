const jwt = require('jsonwebtoken');

const authMiddleware = (roleRequis) => {
  return (req, res, next) => {

    console.log("\n================ AUTH MIDDLEWARE ================");

    // 1. Header
    const authHeader = req.headers.authorization;
    console.log("📩 Authorization Header:", authHeader);

    if (!authHeader) {
      console.log("❌ No Authorization header");
      return res.status(401).json({ error: 'No authorization header' });
    }

    // 2. Token extraction
    const token = authHeader.split(' ')[1];
    console.log("🎟 Token extracted:", token);

    if (!token) {
      console.log("❌ No token found after Bearer");
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(" ")[1];

    try {
      // 3. Verify token
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'fallback_secret'
      );

      console.log("✅ Token decoded:", decoded);

      // 4. Attach user
      req.user = {
  id: decoded.id || decoded._id,
  role: decoded.role
};

      console.log("👤 req.user attached:", req.user);
      console.log("🆔 user id:", req.user?.id || req.user?._id);
      console.log("🔐 user role:", req.user?.role);

      // 5. Role check
      if (roleRequis) {
        console.log("🎯 Required role:", roleRequis);

        if (Array.isArray(roleRequis)) {
          if (!roleRequis.includes(req.user.role)) {
            console.log("❌ Role denied (array check)");
            return res.status(403).json({
              error: `Forbidden. Required roles: ${roleRequis.join(', ')}`
            });
          }
        } else {
          if (req.user.role !== roleRequis) {
            console.log("❌ Role denied (single check)");
            return res.status(403).json({
              error: `Forbidden. Required role: ${roleRequis}`
            });
          }
        }
      }

      console.log("✅ Access granted");
      console.log("================================================\n");

      next();

    } catch (err) {
      console.log("❌ JWT ERROR:", err.message);
      console.log("================================================\n");

      return res.status(401).json({
        error: 'Invalid or expired token'
      });
    }
  };
};

module.exports = authMiddleware;