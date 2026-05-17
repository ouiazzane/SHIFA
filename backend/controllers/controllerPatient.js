const Personne = require('../models/Personne');

// ============================================================
// ControllerPatient — conforme au diagramme UML
// ============================================================

/**
 * GET /api/patients/:id
 * consulterPatient() — PRAT-02
 * Retourne les infos complètes d'un patient (accessible par praticien)
 */
exports.consulterPatient = async (req, res) => {
  try {
    const patient = await Personne.findOne({
      _id: req.params.id,
      role: 'patient'
    }).select('-password');

    if (!patient) {
      return res.status(404).json({ error: 'Patient non trouvé' });
    }

    res.json(patient);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
