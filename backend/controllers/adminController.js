// POST /api/admin/users — créer praticien ou patient
exports.createUser = async (req, res) => {
  try {
    const { nom, prenom, email, password, telephone, specialite, numeroOrdre, bio, anneesExperience, adresse, role } = req.body;
    if (!role || !['praticien', 'patient'].includes(role)) {
      return res.status(400).json({ error: 'Rôle invalide (praticien ou patient requis)' });
    }
    const userData = { nom, prenom, email, password, telephone, role };
    if (role === 'praticien') {
      Object.assign(userData, { specialite, numeroOrdre, bio, anneesExperience });
    } else if (role === 'patient') {
      Object.assign(userData, { adresse });
    }
    const user = new Personne(userData);
    await user.save();
    res.status(201).json({ message: 'Utilisateur créé', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT /api/admin/users/:id — modifier utilisateur
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    // Ne pas permettre de changer le rôle en admin
    if (updates.role && !['praticien', 'patient'].includes(updates.role)) {
      return res.status(400).json({ error: 'Rôle invalide (praticien ou patient requis)' });
    }
    const user = await Personne.findByIdAndUpdate(id, updates, { new: true });
    if (!user) return res.status(404).json({ error: 'Utilisateur non trouvé' });
    res.json({ message: 'Utilisateur modifié', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE /api/admin/users/:id — supprimer utilisateur
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await Personne.findByIdAndDelete(id);
    if (!user) return res.status(404).json({ error: 'Utilisateur non trouvé' });
    res.json({ message: 'Utilisateur supprimé', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
const Rapport = require('../models/Rapport');

// POST /api/admin/rapport : enregistrer un rapport/statistique
exports.saveRapport = async (req, res) => {
  try {
    const { type, tauxOccupation, nombreRendezVous, description, praticien } = req.body;
    const rapport = new Rapport({
      dateGeneration: new Date(),
      type,
      tauxOccupation,
      nombreRendezVous,
      description,
      praticien: praticien || null
    });
    await rapport.save();
    res.status(201).json({ message: 'Rapport enregistré', rapport });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
// GET /api/admin/stats/praticiens : stats par praticien
exports.getStatsPraticiens = async (req, res) => {
  try {
    const periode = parseInt(req.query.periode) || 30;
    const dateMin = new Date();
    dateMin.setDate(dateMin.getDate() - periode);

    // Agrégation par praticien
    const stats = await RendezVous.aggregate([
      { $match: { date: { $gte: dateMin } } },
      {
        $group: {
          _id: '$praticienId',
          totalRDV: { $sum: 1 },
          confirmes: { $sum: { $cond: [{ $eq: ['$statut', 'confirmé'] }, 1, 0] } },
          annules: { $sum: { $cond: [{ $eq: ['$statut', 'annulé'] }, 1, 0] } }
        }
      },
      {
        $lookup: {
          from: 'personnes',
          localField: '_id',
          foreignField: '_id',
          as: 'praticien'
        }
      },
      { $unwind: '$praticien' },
      {
        $project: {
          _id: 0,
          praticienId: '$_id',
          nom: '$praticien.nom',
          prenom: '$praticien.prenom',
          specialite: '$praticien.specialite',
          totalRDV: 1,
          confirmes: 1,
          annules: 1
        }
      },
      { $sort: { nom: 1, prenom: 1 } }
    ]);

    // Taux d'occupation par praticien
    const dispoStats = await Disponibilite.aggregate([
      { $match: { date: { $gte: dateMin } } },
      {
        $group: {
          _id: '$praticien',
          totalSlots: { $sum: 1 },
          slotsReserves: { $sum: { $cond: [{ $eq: ['$statut', 'réservé'] }, 1, 0] } }
        }
      }
    ]);
    // Associer taux d'occupation à chaque praticien
    const dispoMap = {};
    dispoStats.forEach(d => {
      dispoMap[d._id?.toString()] = d.totalSlots > 0 ? (d.slotsReserves / d.totalSlots) * 100 : 0;
    });
    const statsFinal = stats.map(s => ({
      ...s,
      tauxOccupation: Math.round((dispoMap[s.praticienId?.toString()] || 0) * 100) / 100
    }));

    res.json(statsFinal);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const RendezVous = require('../models/RendezVous');
const Disponibilite = require('../models/Disponibilite');

// GET /api/admin/stats : stats globales RDV et taux d'occupation
exports.getStats = async (req, res) => {
  try {
    // Filtre période (en jours)
    const periode = parseInt(req.query.periode) || 30;
    const dateMin = new Date();
    dateMin.setDate(dateMin.getDate() - periode);

    // Total RDV
    const totalRDV = await RendezVous.countDocuments({ date: { $gte: dateMin } });
    // Confirmés
    const confirmes = await RendezVous.countDocuments({ statut: 'confirmé', date: { $gte: dateMin } });
    // Annulés
    const annules = await RendezVous.countDocuments({ statut: 'annulé', date: { $gte: dateMin } });

    // Taux d'occupation = slots réservés / total slots * 100
    const totalSlots = await Disponibilite.countDocuments({ date: { $gte: dateMin } });
    const slotsReserves = await Disponibilite.countDocuments({ statut: 'réservé', date: { $gte: dateMin } });
    const tauxOccupation = totalSlots > 0 ? (slotsReserves / totalSlots) * 100 : 0;

    // RDV par mois (agrégation)
    const rdvParMois = await RendezVous.aggregate([
      { $match: { date: { $gte: dateMin } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m', date: '$date' } },
          total: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    res.json({
      totalRDV,
      confirmes,
      annules,
      tauxOccupation: Math.round(tauxOccupation * 100) / 100,
      rdvParMois
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
const Personne = require('../models/Personne');

// Créer un praticien
exports.createPraticien = async (req, res) => {
  try {
    const { nom, prenom, email, password, specialite, numeroOrdre } = req.body;
    const praticien = new Personne({
      nom,
      prenom,
      email,
      password,
      specialite,
      numeroOrdre,
      role: 'praticien',
      actif: true
    });
    await praticien.save();
    res.status(201).json({ message: 'Praticien créé', praticien });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Modifier un praticien
exports.updatePraticien = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const praticien = await Personne.findByIdAndUpdate(id, updates, { new: true });
    if (!praticien) return res.status(404).json({ error: 'Praticien non trouvé' });
    res.json({ message: 'Praticien modifié', praticien });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Désactiver un praticien (actif: false)
exports.desactiverPraticien = async (req, res) => {
  try {
    const { id } = req.params;
    const praticien = await Personne.findByIdAndUpdate(id, { actif: false }, { new: true });
    if (!praticien) return res.status(404).json({ error: 'Praticien non trouvé' });
    res.json({ message: 'Compte praticien désactivé', praticien });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
