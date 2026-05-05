const mongoose = require("mongoose");

const NotificationSchema = new mongoose.Schema({
  type: String,
  message: String,
  dateEnvoi: Date,
  personne: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Personne"
  }
});

module.exports = mongoose.model("Notification", NotificationSchema);
