const Personne = require('../models/Personne');
const RendezVous = require('../models/RendezVous');
const Disponibilite = require('../models/Disponibilite');

// ============================================================
// ControllerPraticien — conforme au diagramme UML
// ============================================================

/**
 * GET /api/practitioners
 * consulterPraticiens() — Retourne la liste publique des praticiens
 */
exports.consulterPraticiens = async (req, res) => {
  try {
    const praticiens = await Personne.find({ role: 'praticien' }).select('-password');
    res.json(praticiens);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/practitioners/:id
 * consulterProfilPraticien() — Retourne le profil public d'un praticien avec ses disponibilités
 */
exports.consulterProfilPraticien = async (req, res) => {
  try {
    const praticien = await Personne.findOne({ _id: req.params.id, role: 'praticien' }).select('-password');
    if (!praticien) return res.status(404).json({ error: 'Praticien non trouvé' });
    
    // Populate slots/disponibilités
    const slots = await Disponibilite.find({ praticien: praticien._id });
    res.json({ ...praticien.toObject(), disponibilites: slots });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/praticien/planning?date=YYYY-MM-DD
 * consulterPlanning(praticienId) — PRAT-01
 * Retourne les RDV du praticien connecté, filtrable par date
 */
exports.consulterPlanning = async (req, res) => {
  try {
    const praticienId = req.user?.id;

    if (!praticienId) {
      return res.status(401).json({ error: "No user id" });
    }

    const { date } = req.query;

    // Construire le filtre
    const filtre = { praticienId };

    if (date) {
      // Filtrer par jour : du début à la fin de la journée
      const dateDebut = new Date(date);
      dateDebut.setHours(0, 0, 0, 0);
      const dateFin = new Date(date);
      dateFin.setHours(23, 59, 59, 999);
      filtre.date = { $gte: dateDebut, $lte: dateFin };
    }

    const rendezVous = await RendezVous.find(filtre)
      .populate('patientId', 'nom prenom telephone')
      .populate('slotId')
      .sort({ date: 1, heure: 1 });

    res.json(rendezVous);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/praticien/stats
 * consulterStats() — PRAT-05
 * Retourne les statistiques du praticien connecté
 */
exports.consulterStats = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const praticienId = req.user.id;

    // Aujourd'hui
    const aujourdHui = new Date();
    aujourdHui.setHours(0, 0, 0, 0);
    const finJour = new Date();
    finJour.setHours(23, 59, 59, 999);

    // Début de la semaine (lundi)
    const debutSemaine = new Date();
    const jour = debutSemaine.getDay();
    const diff = jour === 0 ? 6 : jour - 1; // Lundi = début
    debutSemaine.setDate(debutSemaine.getDate() - diff);
    debutSemaine.setHours(0, 0, 0, 0);
    const finSemaine = new Date(debutSemaine);
    finSemaine.setDate(finSemaine.getDate() + 6);
    finSemaine.setHours(23, 59, 59, 999);

    // 1. Nb RDV aujourd'hui
    const rdvAujourdHui = await RendezVous.countDocuments({
      praticienId,
      date: { $gte: aujourdHui, $lte: finJour }
    });

    // 2. Nb RDV cette semaine
    const rdvSemaine = await RendezVous.countDocuments({
      praticienId,
      date: { $gte: debutSemaine, $lte: finSemaine }
    });

    // 3. Total patients uniques
    const patientsUniques = await RendezVous.distinct('patientId', { praticienId });

    // 4. Taux d'occupation
    const totalSlots = await Disponibilite.countDocuments({ praticien: praticienId });
    const slotsReserves = await Disponibilite.countDocuments({
      praticien: praticienId,
      statut: 'réservé'
    });
    const tauxOccupation = totalSlots > 0
      ? Math.round((slotsReserves / totalSlots) * 100)
      : 0;

    // 5. Liste des RDV du jour avec patient
    const rdvDuJour = await RendezVous.find({
      praticienId,
      date: { $gte: aujourdHui, $lte: finJour }
    })
      .populate('patientId', 'nom prenom telephone')
      .populate('slotId')
      .sort({ heure: 1 });

    res.json({
      rdvAujourdHui,
      rdvSemaine,
      totalPatientsUniques: patientsUniques.length,
      tauxOccupation,
      rdvDuJour
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
