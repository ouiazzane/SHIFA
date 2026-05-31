const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  type: String,
  message: String,
  dateEnvoi: Date,
  statut: {
    type: String,
    enum: ['envoyé', 'échec', 'en_attente'],
    default: 'envoyé'
  },
  personne: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Personne"
  }
});

module.exports = mongoose.model("Notification", NotificationSchema);
