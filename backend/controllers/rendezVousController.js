const RendezVous = require('../models/RendezVous');
const Disponibilite = require('../models/Disponibilite');
const Personne = require('../models/Personne');
const { envoyerEmailConfirmation } = require('../utils/emailService');

// POST /api/rendezvous - créer RDV
const creerRendezVous = async (req, res) => {
  try {
    const { praticienId, slotId, motif } = req.body;
    const patientId = req.user.id;

    // 1. Vérifier si le slot est libre
    const slot = await Disponibilite.findById(slotId);

    if (!slot) {
      return res.status(404).json({
        message: 'Créneau introuvable'
      });
    }

    if (slot.statut !== 'libre') {
      return res.status(400).json({
        message: 'Ce créneau n\'est plus disponible'
      });
    }

    // 2. Réserver le slot
    slot.statut = 'réservé';
    await slot.save();

    // 3. Créer RDV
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

    // NOTIF-01 : Email de confirmation au patient
    try {
      const patient = await Personne.findById(patientId);
      const praticien = await Personne.findById(praticienId);
      if (patient?.email) {
        // ✅ MODIFICATION 1 : Ajout du 4ème paramètre savedAppointment._id
        envoyerEmailConfirmation(
          patient.email,
          { date: savedAppointment.date, heure: savedAppointment.heure, praticien, motif },
          patient._id,
          savedAppointment._id  // ← AJOUTÉ
        );
      }
    } catch (emailErr) {
      console.error('Email confirmation non envoyé:', emailErr.message);
    }

    res.status(201).json(savedAppointment);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};

// GET /api/rendezvous/my
const consulterMesRendezVous = async (req, res) => {
  try {

    const appointments = await RendezVous.find({
      patientId: req.user.id
    })
      .populate('praticienId', 'nom prenom specialite')
      .populate('slotId')
      .sort({ date: -1 });

    res.json(appointments);

  } catch (error) {

    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};

// GET /api/rendezvous/:id
const consulterRendezVous = async (req, res) => {
  try {
    const appointment = await RendezVous.findById(req.params.id)
      .populate('praticienId', 'nom prenom specialite')
      .populate('patientId', 'nom prenom telephone adresse')
      .populate('slotId');

    if (!appointment) {
      return res.status(404).json({
        message: 'Rendez-vous introuvable'
      });
    }

    res.json(appointment);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};

// PUT /api/rendezvous/:id
const modifierRendezVous = async (req, res) => {
  try {
    const { motif, slotId } = req.body;

    const appointment = await RendezVous.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: 'Rendez-vous introuvable'
      });
    }

    // Modifier slot
    if (slotId && slotId !== appointment.slotId.toString()) {

      const newSlot = await Disponibilite.findById(slotId);

      if (!newSlot || newSlot.statut !== 'libre') {
        return res.status(400).json({
          message: 'Le nouveau créneau n\'est pas disponible'
        });
      }

      // Libérer ancien slot
      const oldSlot = await Disponibilite.findById(appointment.slotId);

      if (oldSlot) {
        oldSlot.statut = 'libre';
        await oldSlot.save();
      }

      // Réserver nouveau slot
      newSlot.statut = 'réservé';
      await newSlot.save();

      appointment.slotId = slotId;
      appointment.date = newSlot.date;
      appointment.heure = newSlot.heureDebut;
    }

    // Modifier motif
    if (motif) {
      appointment.motif = motif;
    }

    const updatedAppointment = await appointment.save();

    res.json(updatedAppointment);

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};

// DELETE /api/rendezvous/:id
const annulerRendezVous = async (req, res) => {
  try {
    const appointment = await RendezVous.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        message: 'Rendez-vous introuvable'
      });
    }

    // Libérer slot
    const slot = await Disponibilite.findById(appointment.slotId);

    if (slot) {
      slot.statut = 'libre';
      await slot.save();
    }

    // Annuler RDV
    appointment.statut = 'annulé';
    await appointment.save();

    res.json({
      message: 'Rendez-vous annulé avec succès',
      appointment
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  creerRendezVous,
  consulterMesRendezVous,
  consulterRendezVous,
  modifierRendezVous,
  annulerRendezVous
};