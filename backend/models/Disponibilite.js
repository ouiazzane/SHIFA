const mongoose = require("mongoose");

const DisponibiliteSchema = new mongoose.Schema({
  date: Date,
  heureDebut: String,
  heureFin: String,
  praticien: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Personne"
  },
  statut: {
    type: String,
    enum: ['libre', 'réservé', 'bloqué'],
    default: 'libre'
  }
});

module.exports = mongoose.model("Disponibilite", DisponibiliteSchema);
