const jwt = require('jsonwebtoken');

const authMiddleware = (roleRequis) => {
  return (req, res, next) => {
    try {
      // Récupérer le token depuis le header
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: "Accès refusé. Aucun token fourni." });
      }

      const token = authHeader.split(' ')[1];
      
      // Vérifier le token
      // Note: Assure-toi que JWT_SECRET est défini dans .env
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Assigner l'utilisateur décodé à la requête
      req.user = decoded;

      // Vérifier le rôle si un rôle spécifique est requis
      // Note: On pourrait aussi adapter pour que "admin" puisse passer partout
      if (roleRequis && req.user.role !== roleRequis && req.user.role !== 'admin') {
        return res.status(403).json({ message: "Accès interdit. Rôle insuffisant." });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: "Token invalide ou expiré." });
    }
  };
};

module.exports = authMiddleware;
