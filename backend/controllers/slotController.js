const Slot = require('../models/Slot');

// PRAT-03-T2 : POST /api/slots - créer un créneau
const createSlot = async (req, res) => {
  try {
    const { praticienId, date, heureDebut, heureFin } = req.body;

    if (!praticienId || !date || !heureDebut || !heureFin) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    // Vérification des chevauchements pour ce praticien à cette date
    const chevauchement = await Slot.findOne({
      praticienId,
      date,
      $or: [
        {
          heureDebut: { $lt: heureFin },
          heureFin: { $gt: heureDebut }
        }
      ]
    });

    if (chevauchement) {
      return res.status(400).json({ message: "Ce créneau chevauche un créneau existant." });
    }

    const newSlot = new Slot({
      praticienId,
      date,
      heureDebut,
      heureFin,
      statut: 'libre'
    });

    await newSlot.save();
    return res.status(201).json(newSlot);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la création du créneau.", error: error.message });
  }
};

// PRAT-03-T3 : GET /api/slots - lister créneaux avec filtres
const getSlots = async (req, res) => {
  try {
    const { practitionerId, date, statut } = req.query;
    let query = {};

    // Note: l'énoncé mentionne practitionerId dans l'URL mais on stocke praticienId dans le DB
    if (practitionerId) query.praticienId = practitionerId;
    if (date) query.date = date;
    if (statut) query.statut = statut;

    const slots = await Slot.find(query).sort({ date: 1, heureDebut: 1 });
    return res.status(200).json(slots);
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la récupération des créneaux.", error: error.message });
  }
};

// PRAT-03-T4 : PUT /api/slots/:id/bloquer - passer statut à "bloqué"
const blockSlot = async (req, res) => {
  try {
    const { id } = req.params;
    
    const slot = await Slot.findById(id);
    if (!slot) {
      return res.status(404).json({ message: "Créneau introuvable." });
    }

    if (slot.statut === 'réservé') {
      return res.status(400).json({ message: "Impossible de bloquer un créneau déjà réservé." });
    }

    slot.statut = 'bloqué';
    await slot.save();

    return res.status(200).json({ message: "Créneau bloqué avec succès.", slot });
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors du blocage du créneau.", error: error.message });
  }
};

// PRAT-03-T5 : DELETE /api/slots/:id - supprimer un créneau
const deleteSlot = async (req, res) => {
  try {
    const { id } = req.params;

    const slot = await Slot.findById(id);
    if (!slot) {
      return res.status(404).json({ message: "Créneau introuvable." });
    }

    if (slot.statut === 'réservé') {
      return res.status(400).json({ message: "Impossible de supprimer un créneau déjà réservé." });
    }

    await Slot.findByIdAndDelete(id);
    return res.status(200).json({ message: "Créneau supprimé avec succès." });
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la suppression du créneau.", error: error.message });
  }
};

module.exports = {
  createSlot,
  getSlots,
  blockSlot,
  deleteSlot
};
