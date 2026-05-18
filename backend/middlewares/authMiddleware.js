const jwt = require('jsonwebtoken');

/**
 * Middleware pour sécuriser les routes via JWT
 * @param {string} roleRequis - Facultatif : 'patient' ou 'praticien'
 */
const authMiddleware = (roleRequis) => {
  return (req, res, next) => {
    // 1. Récupérer le token du header Authorization
    // Format attendu : "Bearer <votre_token>"
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ 
        error: 'Accès refusé. Vous devez être connecté pour accéder à cette ressource.' 
      });
    }

    try {
      // 2. Vérifier la validité du token
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
      
      // On attache les infos de l'utilisateur à la requête (id, role)
      req.user = decoded;

      // 3. Vérification optionnelle du rôle (si spécifié pour la route)
      if (roleRequis) {
        if (Array.isArray(roleRequis)) {
          if (!roleRequis.includes(req.user.role)) {
            return res.status(403).json({ 
              error: `Accès interdit. Cette action nécessite l'un des rôles : ${roleRequis.join(', ')}` 
            });
          }
        } else if (req.user.role !== roleRequis) {
          return res.status(403).json({ 
            error: `Accès interdit. Cette action nécessite le rôle : ${roleRequis}` 
          });
        }
      }

      next();
    } catch (err) {
      return res.status(401).json({ error: 'Session invalide ou expirée. Veuillez vous reconnecter.' });
    }
  };
};

module.exports = authMiddleware;

