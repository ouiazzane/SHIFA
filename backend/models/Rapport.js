const mongoose = require("mongoose");

const RapportSchema = new mongoose.Schema({
  dateGeneration: Date,
  type: String,
  tauxOccupation: Number,
  nombreRendezVous: Number,
  description: String,
  praticien: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Personne"
  }
});

module.exports = mongoose.model("Rapport", RapportSchema);
