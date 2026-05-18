const twilio = require('twilio');
const Notification = require('../models/Notification');

let client = null;

// Initialise Twilio seulement si les variables d'env sont présentes
if (process.env.TWILIO_SID && process.env.TWILIO_TOKEN) {
  client = twilio(process.env.TWILIO_SID, process.env.TWILIO_TOKEN);
  console.log('📱 Twilio initialisé');
} else {
  console.warn('⚠️  Twilio non configuré (TWILIO_SID / TWILIO_TOKEN manquants) — SMS désactivés');
}

/**
 * NOTIF-03 : Envoie un SMS de rappel via Twilio
 * Enregistre une Notification en base (envoyer())
 * @param {string} telephone - numéro du patient (10 chiffres ou format international)
 * @param {string} message   - texte du SMS
 * @param {ObjectId} patientId - référence Personne
 */
const envoyerSMS = async (telephone, message, patientId) => {
  if (!client) {
    console.warn('⚠️  SMS ignoré — Twilio non configuré');
    return;
  }

  if (!telephone) {
    console.warn('⚠️  SMS ignoré — numéro de téléphone manquant');
    return;
  }

  try {
    await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE,
      to: telephone
    });

    // envoyer() — enregistrement Notification
    await Notification.create({
      type: 'sms_rappel',
      message,
      dateEnvoi: new Date(),
      personne: patientId
    });

    console.log(`✅ SMS envoyé à ${telephone}`);
  } catch (err) {
    console.error('❌ Erreur envoi SMS:', err.message);
    await Notification.create({
      type: 'sms_rappel',
      message: `[ECHEC] ${message}`,
      dateEnvoi: new Date(),
      personne: patientId
    });
  }
};

module.exports = { envoyerSMS };
