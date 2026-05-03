const mongoose = require("mongoose");

const PersonneSchema = new mongoose.Schema({
  nom: String,
  prenom: String,
  telephone: String,
  email: String,
  password: String,
  role: {
    type: String,
    enum: ["patient", "praticien", "admin"]
  },
  adresse: String,
  specialite: String
});

module.exports = mongoose.model("Personne", PersonneSchema);
