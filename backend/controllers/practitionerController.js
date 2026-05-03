const Personne = require('../models/Personne');
const Disponibilite = require('../models/Disponibilite');

// GET /api/practitioners
exports.getAllPractitioners = async (req, res) => {
  try {
    const practitioners = await Personne.find({ role: 'praticien' });
    res.json(practitioners);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/practitioners/:id
exports.getPractitionerById = async (req, res) => {
  try {
    const practitioner = await Personne.findOne({ _id: req.params.id, role: 'praticien' });
    if (!practitioner) return res.status(404).json({ error: 'Praticien non trouvé' });
    // Populate slots/disponibilités
    const slots = await Disponibilite.find({ praticien: practitioner._id });
    res.json({ ...practitioner.toObject(), disponibilites: slots });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
