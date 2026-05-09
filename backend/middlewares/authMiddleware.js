const authMiddleware = (roleRequis) => {
  return (req, res, next) => {
    // 🔓 AUTHENTIFICATION DÉSACTIVÉE TEMPORAIREMENT
    // On injecte un utilisateur fictif pour éviter que les contrôleurs ne plantent
    if (roleRequis === 'praticien') {
      req.user = { id: "65b2a1c9e4b01234567890ab", role: "praticien" };
    } else {
      req.user = { id: "65b2a1c9e4b01234567890cc", role: "patient" };
    }

    console.log(`🔓 Mode Sans-Auth : Accès autorisé en tant que ${req.user.role}`);
    next();
  };
};

module.exports = authMiddleware;

