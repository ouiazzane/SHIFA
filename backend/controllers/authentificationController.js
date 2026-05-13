const Personne = require('../models/Personne');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// POST /api/auth/login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log("📩 LOGIN REQUEST:", email);

    // 1. Vérifier si l'utilisateur existe
    const user = await Personne.findOne({ email });

    console.log("👤 USER FOUND:", user);

    // 🔥 DEBUG PASSWORD INPUT / DB
    console.log("🔵 INPUT PASSWORD:", password);
    console.log("🧪 DB PASSWORD:", user?.password);

    if (!user) {
      console.log("❌ EMAIL NOT FOUND");
      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    // 2. Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);

    // 🔥 DEBUG RESULT
    console.log("🔐 PASSWORD MATCH:", isMatch);

    if (!isMatch) {
      console.log("❌ WRONG PASSWORD");

      // 🔥 EXTRA DEBUG
      console.log("INPUT RAW:", password);
      console.log("HASH:", user.password);

      return res.status(401).json({ error: 'Identifiants invalides' });
    }

    // 3. Générer le token JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );

    console.log("✅ LOGIN SUCCESS");
    console.log("RAW PASSWORD:", `"${password}"`);
    console.log("DB PASSWORD:", user.password);
    console.log("COMPARE:", await bcrypt.compare(password, user.password));

    res.json({
      token,
      user: {
        id: user._id,
        nom: user.nom,
        prenom: user.prenom,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error("🔥 LOGIN ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// POST /api/auth/logout
exports.logout = async (req, res) => {
  res.json({ message: 'Déconnexion réussie' });
};