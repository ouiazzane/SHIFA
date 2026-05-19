const Notification = require('../models/Notification');

/**
 * NOTIF-04 : Consulter toutes les notifications envoyées
 * GET /api/notifications
 * Accessible par l'admin uniquement
 */
const consulterNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find()
      .populate('personne', 'nom prenom email role')
      .sort({ dateEnvoi: -1 });

    res.json(notifications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = { consulterNotifications };
