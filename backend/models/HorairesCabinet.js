const mongoose = require('mongoose');

const HorairesCabinetSchema = new mongoose.Schema({
  joursOuverts: [{ type: String, required: true }], // ex: ['lundi', 'mardi', ...]
  heureDebut: { type: String, required: true },    // format '08:00'
  heureFin: { type: String, required: true },      // format '18:00'
  dureeCreneauMinutes: { type: Number, required: true }
});

module.exports = mongoose.model('HorairesCabinet', HorairesCabinetSchema);
