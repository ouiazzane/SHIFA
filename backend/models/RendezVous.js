const mongoose = require('mongoose');

const RendezVousSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Personne',
    required: true
  },
  praticienId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Personne',
    required: true
  },
  slotId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Disponibilite',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  heure: {
    type: String,
    required: true
  },
  motif: {
    type: String,
    required: true
  },
  statut: {
    type: String,
    enum: ['confirmé', 'annulé', 'en attente'],
    default: 'en attente',
    required: true
  }
});

module.exports = mongoose.model('RendezVous', RendezVousSchema);
