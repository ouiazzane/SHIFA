const Disponibilite = require('../models/Disponibilite');

// GET /api/slots?practitionerId=&date=
exports.getSlots = async (req, res) => {
  try {
    const { practitionerId, date } = req.query;
    if (!practitionerId || !date) {
      return res.status(400).json({ error: 'practitionerId et date requis' });
    }
    // Recherche des créneaux pour ce praticien à la date donnée
    const slots = await Disponibilite.find({
      praticien: practitionerId,
      date: new Date(date)
    });
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
