const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  praticienId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // Remplace 'User' par le nom du modèle Praticien si différent
    required: true
  },
  date: {
    type: String, // Format YYYY-MM-DD
    required: true
  },
  heureDebut: {
    type: String, // Format HH:mm
    required: true
  },
  heureFin: {
    type: String, // Format HH:mm
    required: true
  },
  statut: {
    type: String,
    enum: ['libre', 'réservé', 'bloqué'],
    default: 'libre'
  }
}, { timestamps: true });

module.exports = mongoose.model('Slot', slotSchema);
