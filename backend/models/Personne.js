const mongoose = require("mongoose");

const PersonneSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  telephone: String,
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: String,
    resetToken: String,
    resetTokenExpiry: Date,
  role: {
    type: String,
      enum: ["parent", "patient", "praticien", "admin"],
    required: true
  },
  adresse: String,
  // Champs spécifiques aux praticiens
  specialite: String,
  numeroOrdre: String, // Numéro d'ordre professionnel
  bio: String,
  photo: String, // URL ou base64
  anneesExperience: Number,
  actif: {
    type: Boolean,
    default: true
  }
  });

module.exports = mongoose.model("Personne", PersonneSchema);
