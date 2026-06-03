const nodemailer = require('nodemailer');
const Notification = require('../models/Notification');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

/**
 * NOTIF-01 : Envoie un email de confirmation après création d'un RDV
 * Enregistre une Notification en base (envoyer())
 */
// ✅ MODIFICATION 3 : Ajout du 4ème paramètre rdvId
const envoyerEmailConfirmation = async (patientEmail, rdvData, patientId, rdvId) => {
  const { date, heure, praticien, motif } = rdvData;
  const dateFormatee = new Date(date).toLocaleDateString('fr-FR');

  const mailOptions = {
    from: `"SHIFA" <${process.env.SMTP_USER}>`,
    to: patientEmail,
    subject: '✅ Confirmation de votre rendez-vous - SHIFA',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #2c7be5;">Votre rendez-vous est confirmé 🎉</h2>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr style="background: #f9fafb;"><td style="padding: 10px; font-weight: bold;">Date</td><td style="padding: 10px;">${dateFormatee}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Heure</td><td style="padding: 10px;">${heure}</td></tr>
          <tr style="background: #f9fafb;"><td style="padding: 10px; font-weight: bold;">Praticien</td><td style="padding: 10px;">Dr. ${praticien?.prenom || ''} ${praticien?.nom || ''}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Motif</td><td style="padding: 10px;">${motif}</td></tr>
        </table>
        <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">Merci de votre confiance — SHIFA</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    // ✅ MODIFICATION 4 : Ajout de statut: 'envoyé' et rdv: rdvId
    await Notification.create({
      type: 'email_confirmation',
      message: `Confirmation RDV du ${dateFormatee} à ${heure}`,
      dateEnvoi: new Date(),
      statut: 'envoyé',        // ← AJOUTÉ
      personne: patientId,
      rdv: rdvId               // ← AJOUTÉ
    });
    console.log(`✅ Email de confirmation envoyé à ${patientEmail}`);
  } catch (err) {
    console.error('❌ Erreur envoi email confirmation:', err.message);
    // ✅ MODIFICATION 5 : Ajout de statut: 'échec' et rdv: rdvId
    await Notification.create({
      type: 'email_confirmation',
      message: `[ECHEC] Confirmation RDV du ${dateFormatee} à ${heure}`,
      dateEnvoi: new Date(),
      statut: 'échec',         // ← AJOUTÉ
      personne: patientId,
      rdv: rdvId               // ← AJOUTÉ
    });
  }
};

/**
 * NOTIF-02 : Envoie un email de rappel 24h avant le RDV
 * Enregistre une Notification en base (envoyer())
 */
// ✅ MODIFICATION 6 : Ajout du 4ème paramètre rdvId
const envoyerEmailRappel = async (patientEmail, rdvData, patientId, rdvId) => {
  const { date, heure, praticien } = rdvData;
  const dateFormatee = new Date(date).toLocaleDateString('fr-FR');

  const mailOptions = {
    from: `"SHIFA" <${process.env.SMTP_USER}>`,
    to: patientEmail,
    subject: '⏰ Rappel : Votre rendez-vous est demain - SHIFA',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #f59e0b;">Rappel de rendez-vous 🔔</h2>
        <p>Votre rendez-vous est prévu <strong>demain</strong> :</p>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          <tr style="background: #f9fafb;"><td style="padding: 10px; font-weight: bold;">Date</td><td style="padding: 10px;">${dateFormatee}</td></tr>
          <tr><td style="padding: 10px; font-weight: bold;">Heure</td><td style="padding: 10px;">${heure}</td></tr>
          <tr style="background: #f9fafb;"><td style="padding: 10px; font-weight: bold;">Praticien</td><td style="padding: 10px;">Dr. ${praticien?.prenom || ''} ${praticien?.nom || ''}</td></tr>
        </table>
        <p style="color: #6b7280; font-size: 13px; margin-top: 24px;">À demain ! — SHIFA</p>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    // ✅ MODIFICATION 7 : Ajout de statut: 'envoyé' et rdv: rdvId
    await Notification.create({
      type: 'email_rappel',
      message: `Rappel RDV du ${dateFormatee} à ${heure}`,
      dateEnvoi: new Date(),
      statut: 'envoyé',        // ← AJOUTÉ
      personne: patientId,
      rdv: rdvId               // ← AJOUTÉ
    });
    console.log(`✅ Email de rappel envoyé à ${patientEmail}`);
  } catch (err) {
    console.error('❌ Erreur envoi email rappel:', err.message);
    // ✅ MODIFICATION 8 : Ajout de statut: 'échec' et rdv: rdvId
    await Notification.create({
      type: 'email_rappel',
      message: `[ECHEC] Rappel RDV du ${dateFormatee} à ${heure}`,
      dateEnvoi: new Date(),
      statut: 'échec',         // ← AJOUTÉ
      personne: patientId,
      rdv: rdvId               // ← AJOUTÉ
    });
  }
};

module.exports = { envoyerEmailConfirmation, envoyerEmailRappel };