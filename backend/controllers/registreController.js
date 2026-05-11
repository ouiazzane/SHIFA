const Personne = require('../models/Personne');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper pour vérifier les données (comme dans le diagramme)
const verifierDonnees = async (email) => {
  const user = await Personne.findOne({ email });
  if (user) {
    throw new Error('Email déjà utilisé');
  }
};

// POST /api/auth/register/patient
exports.inscrirePatient = async (req, res) => {
  try {
    const { nom, prenom, email, password, telephone, adresse } = req.body;

    await verifierDonnees(email);

    const hashedPassword = await bcrypt.hash(password, 10);

    const patient = await Personne.create({
      nom,
      prenom,
      email,
      password: hashedPassword,
      telephone,
      adresse,
      role: 'patient'
    });

    const token = jwt.sign(
      { id: patient._id, role: patient.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: {
        id: patient._id,
        nom: patient.nom,
        prenom: patient.prenom,
        email: patient.email,
        role: patient.role
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// POST /api/auth/register/praticien
exports.inscrirePraticien = async (req, res) => {
  try {
    const { 
      nom, prenom, email, password, telephone, adresse, 
      specialite, numeroOrdre, bio, anneesExperience 
    } = req.body;

    await verifierDonnees(email);

    const hashedPassword = await bcrypt.hash(password, 10);

    const praticien = await Personne.create({
      nom,
      prenom,
      email,
      password: hashedPassword,
      telephone,
      adresse,
      role: 'praticien',
      specialite,
      numeroOrdre,
      bio,
      anneesExperience
    });

    const token = jwt.sign(
      { id: praticien._id, role: praticien.role },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '24h' }
    );

    res.status(201).json({
      token,
      user: {
        id: praticien._id,
        nom: praticien.nom,
        prenom: praticien.prenom,
        email: praticien.email,
        role: praticien.role,
        specialite: praticien.specialite
      }
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
