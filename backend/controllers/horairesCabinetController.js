const HorairesCabinet = require('../models/HorairesCabinet');

// GET /api/admin/horaires : retourner la config actuelle
exports.getHoraires = async (req, res) => {
  try {
    const horaires = await HorairesCabinet.findOne();
    res.json(horaires || {});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/admin/horaires : sauvegarder ou mettre à jour (upsert)
exports.saveHoraires = async (req, res) => {
  try {
    const { joursOuverts, heureDebut, heureFin, dureeCreneauMinutes } = req.body;
    const horaires = await HorairesCabinet.findOneAndUpdate(
      {},
      { joursOuverts, heureDebut, heureFin, dureeCreneauMinutes },
      { upsert: true, new: true }
    );
    res.json({ message: 'Horaires cabinet sauvegardés', horaires });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
