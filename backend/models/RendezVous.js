const mongoose = require("mongoose");

const RendezVousSchema = new mongoose.Schema({
  date: Date,
  heure: String,
  motif: String,
  statut: String,
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Personne"
  },
  praticien: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Personne"
  }
});

module.exports = mongoose.model("RendezVous", RendezVousSchema);
