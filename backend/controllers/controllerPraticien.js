const Personne = require('../models/Personne');
const RendezVous = require('../models/RendezVous');
const Disponibilite = require('../models/Disponibilite');


// =====================
// LISTE PRATICIENS
// =====================
exports.consulterPraticiens = async (req, res) => {
  try {
    const data = await Personne.find({
      role: 'praticien',
      actif: true
    }).select('-password');

    res.json(data);
  } catch (err) {
    console.log("ERROR LISTE:", err);
    res.status(500).json({ error: err.message });
  }
};


// =====================
// PROFIL PRATICIEN
// =====================
exports.consulterProfilPraticien = async (req, res) => {
  try {
    const praticien = await Personne.findOne({
      _id: req.params.id,
      role: 'praticien'
    }).select('-password');

    if (!praticien) {
      return res.status(404).json({ error: 'Praticien introuvable' });
    }

    const disponibilites = await Disponibilite.find({
      praticien: praticien._id
    });

    res.json({
      ...praticien.toObject(),
      disponibilites
    });

  } catch (err) {
    console.log("ERROR PROFIL:", err);
    res.status(500).json({ error: err.message });
  }
};


// =====================
// PLANNING PRATICIEN
// =====================
exports.consulterPlanning = async (req, res) => {
  try {
    console.log("REQ USER:", req.user);

    const praticienId = req.user?.id || req.user?._id;

    if (!praticienId) {
      console.log("❌ NO PRATICIEN ID");
      return res.status(401).json({ error: "Non authentifié" });
    }

    const { date } = req.query;

    const filtre = { praticienId };

    if (date && date.trim() !== "") {
      const d = new Date(date);

      if (isNaN(d.getTime())) {
        return res.status(400).json({ error: "Date invalide" });
      }

      const debut = new Date(d);
      debut.setHours(0, 0, 0, 0);

      const fin = new Date(d);
      fin.setHours(23, 59, 59, 999);

      filtre.date = { $gte: debut, $lte: fin };
    }

    console.log("📅 FILTRE PLANNING:", filtre);

    const rdv = await RendezVous.find(filtre)
    
      .populate('patientId', 'nom prenom telephone')
      .populate('slotId')
      .sort({ date: 1, heure: 1 });

    res.json(rdv);
    console.log("RDV:", rdv);

  } catch (err) {
    console.log("ERROR PLANNING:", err);
    res.status(500).json({ error: err.message });
  }
};


// =====================
// STATS PRATICIEN
// =====================
exports.consulterStats = async (req, res) => {
  try {
    const praticienId = req.user?.id || req.user?._id;

    console.log("📊 STATS PRATICIEN:", praticienId);

    if (!praticienId) {
      return res.status(401).json({ error: "Non authentifié" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const endToday = new Date();
    endToday.setHours(23, 59, 59, 999);

    const day = today.getDay();
    const diff = day === 0 ? 6 : day - 1;

    const startWeek = new Date();
    startWeek.setDate(startWeek.getDate() - diff);
    startWeek.setHours(0, 0, 0, 0);

    const endWeek = new Date(startWeek);
    endWeek.setDate(endWeek.getDate() + 6);
    endWeek.setHours(23, 59, 59, 999);

    const rdvAujourdHui = await RendezVous.countDocuments({
      praticienId,
      date: { $gte: today, $lte: endToday }
    });

    const rdvSemaine = await RendezVous.countDocuments({
      praticienId,
      date: { $gte: startWeek, $lte: endWeek }
    });

    const patientsUniques = await RendezVous.distinct('patientId', {
      praticienId
    });

    const totalSlots = await Disponibilite.countDocuments({
      praticien: praticienId
    });

    const slotsReserves = await Disponibilite.countDocuments({
      praticien: praticienId,
      statut: 'réservé'
    });

    const tauxOccupation = totalSlots
      ? Math.round((slotsReserves / totalSlots) * 100)
      : 0;

    const rdvDuJour = await RendezVous.find({
      praticienId,
      date: { $gte: today, $lte: endToday }
    }).populate('patientId', 'nom prenom telephone');

    res.json({
      rdvAujourdHui,
      rdvSemaine,
      totalPatientsUniques: patientsUniques.length,
      tauxOccupation,
      rdvDuJour
    });

  } catch (err) {
    console.log("ERROR STATS:", err);
    res.status(500).json({ error: err.message });
  }
};