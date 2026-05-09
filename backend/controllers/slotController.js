const Disponibilite = require('../models/Disponibilite');

// GET /api/slots?practitionerId=&date=
exports.getSlots = async (req, res) => {
  try {
    const { practitionerId, date } = req.query;

    console.log("DEBUG:", practitionerId, date);

    if (!practitionerId || !date) {
      return res.status(400).json({ error: 'practitionerId et date requis' });
    }

    const slots = await Disponibilite.find({
      praticien: practitionerId
    });

    console.log("ALL SLOTS:", slots);

    res.json(slots);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST /api/slots — Créer une nouvelle disponibilité
exports.createSlot = async (req, res) => {
  try {
    const { date, heureDebut, heureFin } = req.body;

    // Validation des champs obligatoires
    if (!date || !heureDebut || !heureFin) {
      return res.status(400).json({ error: 'date, heureDebut et heureFin sont requis' });
    }

    // Vérification de chevauchement avec les créneaux existants du même praticien
    const chevauchement = await Disponibilite.findOne({
      praticien: req.user.id,
      date: new Date(date),
      $or: [
        { heureDebut: { $lt: heureFin }, heureFin: { $gt: heureDebut } }
      ]
    });

    if (chevauchement) {
      return res.status(409).json({
        error: 'Ce créneau chevauche une disponibilité existante',
        conflit: chevauchement
      });
    }

    const slot = await Disponibilite.create({
      date: new Date(date),
      heureDebut,
      heureFin,
      praticien: req.user.id,
      statut: 'libre'
    });

    res.status(201).json(slot);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /api/slots/:id — Modifier le statut d'une disponibilité (ex: bloquer)
exports.updateSlotStatus = async (req, res) => {
  try {
    const { statut } = req.body;

    if (!statut || !['libre', 'réservé', 'bloqué'].includes(statut)) {
      return res.status(400).json({ error: "statut invalide. Valeurs acceptées : 'libre', 'réservé', 'bloqué'" });
    }

    const slot = await Disponibilite.findOneAndUpdate(
      { _id: req.params.id, praticien: req.user.id },
      { statut },
      { new: true }
    );

    if (!slot) {
      return res.status(404).json({ error: 'Créneau non trouvé ou accès refusé' });
    }

    res.json(slot);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE /api/slots/:id — Supprimer une disponibilité
exports.deleteSlot = async (req, res) => {
  try {
    const slot = await Disponibilite.findOneAndDelete({
      _id: req.params.id,
      praticien: req.user.id
    });

    if (!slot) {
      return res.status(404).json({ error: 'Créneau non trouvé ou accès refusé' });
    }

    res.json({ message: 'Créneau supprimé avec succès', slot });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};