const RendezVous = require('../models/RendezVous');
const Disponibilite = require('../models/Disponibilite');

// POST /api/rendezvous - créer RDV
const creerRendezVous = async (req, res) => {
  try {
    const { praticienId, slotId, motif } = req.body;
    const patientId = req.user.id;

    // 1. Vérifier si le slot est libre
    const slot = await Disponibilite.findById(slotId);
    if (!slot) {
      return res.status(404).json({ message: 'Créneau introuvable' });
    }
    if (slot.statut !== 'libre') {
      return res.status(400).json({ message: 'Ce créneau n\'est plus disponible' });
    }

    // 2. Passer le slot en "réservé"
    slot.statut = 'réservé';
    await slot.save();

    // 3. Créer le rendez-vous
    const newAppointment = new RendezVous({
      patientId,
      praticienId,
      slotId,
      date: slot.date,
      heure: slot.heureDebut,
      motif,
      statut: 'en attente'
    });

    const savedAppointment = await newAppointment.save();
    res.status(201).json(savedAppointment);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/rendezvous/my - liste RDV du patient connecté
const consulterMesRendezVous = async (req, res) => {
  try {
    const patientId = req.user.id;
    // Trié par date descendante
    const appointments = await RendezVous.find({ patientId })
      .populate('praticienId', 'nom prenom specialite')
      .populate('slotId')
      .sort({ date: -1 });
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/rendezvous/:id - détail d'un RDV
const consulterRendezVous = async (req, res) => {
  try {
    const appointment = await RendezVous.findById(req.params.id)
      .populate('praticienId', 'nom prenom specialite')
      .populate('slotId');

    if (!appointment) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }

    // Vérifier que le RDV appartient bien au patient
    if (appointment.patientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé. Ce n\'est pas votre rendez-vous.' });
    }

    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/rendezvous/:id - modifier
const modifierRendezVous = async (req, res) => {
  try {
    const { motif, slotId } = req.body;
    const appointmentId = req.params.id;

    const appointment = await RendezVous.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }

    // Vérifier l'appartenance
    if (appointment.patientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    // Si on modifie le créneau
    if (slotId && slotId !== appointment.slotId.toString()) {
      const newSlot = await Disponibilite.findById(slotId);
      if (!newSlot || newSlot.statut !== 'libre') {
        return res.status(400).json({ message: 'Le nouveau créneau n\'est pas disponible' });
      }

      // Libérer l'ancien slot
      const oldSlot = await Disponibilite.findById(appointment.slotId);
      if (oldSlot) {
        oldSlot.statut = 'libre';
        await oldSlot.save();
      }

      // Réserver le nouveau slot
      newSlot.statut = 'réservé';
      await newSlot.save();

      appointment.slotId = slotId;
      appointment.date = newSlot.date;
      appointment.heure = newSlot.heureDebut;
    }

    // Mettre à jour le motif si fourni
    if (motif) {
      appointment.motif = motif;
    }

    const updatedAppointment = await appointment.save();
    res.json(updatedAppointment);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/rendezvous/:id - annuler (vérifier règle 24h)
const annulerRendezVous = async (req, res) => {
  try {
    const appointmentId = req.params.id;
    const appointment = await RendezVous.findById(appointmentId);

    if (!appointment) {
      return res.status(404).json({ message: 'Rendez-vous introuvable' });
    }

    // Vérifier l'appartenance
    if (appointment.patientId.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    // Règle des 24h
    const now = new Date();
    const appointmentDate = new Date(appointment.date);
    if (appointment.heure) {
      const [hours, minutes] = appointment.heure.split(':');
      appointmentDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    }
    
    const timeDiffMs = appointmentDate.getTime() - now.getTime();
    const hoursDiff = timeDiffMs / (1000 * 60 * 60);

    // Si la différence est inférieure à 24h
    if (hoursDiff < 24 && hoursDiff > 0) {
      return res.status(403).json({ message: 'Annulation impossible à moins de 24h du rendez-vous.' });
    }
    
    // Si RDV déjà passé
    if (hoursDiff <= 0) {
      return res.status(403).json({ message: 'Le rendez-vous est déjà passé.' });
    }

    // Libérer le slot
    const slot = await Disponibilite.findById(appointment.slotId);
    if (slot) {
      slot.statut = 'libre';
      await slot.save();
    }

    // Passer le RDV en "annulé"
    appointment.statut = 'annulé';
    await appointment.save();

    res.json({ message: 'Rendez-vous annulé avec succès et créneau libéré', appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  creerRendezVous,
  consulterMesRendezVous,
  consulterRendezVous,
  modifierRendezVous,
  annulerRendezVous
};
