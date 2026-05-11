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
  role: {
    type: String,
    enum: ["patient", "praticien", "admin"],
    required: true
  },
  adresse: String,
  // Champs spécifiques aux praticiens
  specialite: String,
  numeroOrdre: String, // Numéro d'ordre professionnel
  bio: String,
  photo: String, // URL ou base64
  anneesExperience: Number
});

module.exports = mongoose.model("Personne", PersonneSchema);
