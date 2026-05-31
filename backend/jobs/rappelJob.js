const cron = require('node-cron');
const RendezVous = require('../models/RendezVous');
const { envoyerEmailRappel } = require('../utils/emailService');
const { envoyerSMS } = require('../utils/smsService');

/**
 * NOTIF-02 + NOTIF-03 : Rappels automatiques 24h avant le RDV
 * - Requête MongoDB : RDVs dont date = demain et statut ≠ annulé
 * - Pour chaque RDV : envoie email de rappel (NOTIF-02) + SMS si téléphone (NOTIF-03)
 */
const envoyerRappels = async () => {
  console.log('🕗 [rappelJob] Lancement du job de rappel RDV...');

  // Plage de demain : 00:00:00 → 23:59:59
  const demain = new Date();
  demain.setDate(demain.getDate() + 1);
  demain.setHours(0, 0, 0, 0);

  const finDemain = new Date(demain);
  finDemain.setHours(23, 59, 59, 999);

  try {
    const rdvs = await RendezVous.find({
      date: { $gte: demain, $lte: finDemain },
      statut: { $ne: 'annulé' }
    })
      .populate('patientId', 'nom prenom email telephone')
      .populate('praticienId', 'nom prenom');

    console.log(`📋 [rappelJob] ${rdvs.length} RDV trouvé(s) pour demain`);

    for (const rdv of rdvs) {
      const patient = rdv.patientId;
      if (!patient) continue;

      const rdvData = {
        date: rdv.date,
        heure: rdv.heure,
        praticien: rdv.praticienId
      };

      // NOTIF-02 : Email de rappel
      if (patient.email) {
        // ✅ MODIFICATION 1 : Ajout du 4ème paramètre rdv._id
        await envoyerEmailRappel(patient.email, rdvData, patient._id, rdv._id);
      }

      // NOTIF-03 : SMS uniquement si patient.telephone existe en base
      if (patient.telephone) {
        const smsMessage = `Rappel SHIFA : votre RDV avec Dr. ${rdv.praticienId?.nom || ''} est demain à ${rdv.heure}`;
        // ✅ MODIFICATION 2 : Ajout du 4ème paramètre rdv._id
        await envoyerSMS(patient.telephone, smsMessage, patient._id, rdv._id);
      }
    }

    console.log('✅ [rappelJob] Job terminé');
  } catch (err) {
    console.error('❌ [rappelJob] Erreur:', err.message);
  }
};

// Planification : tous les jours à 08h00 (NOTIF-02 spec)
cron.schedule('0 8 * * *', envoyerRappels);

console.log('⏰ [rappelJob] Rappels RDV planifiés — exécution chaque jour à 08h00');

module.exports = { envoyerRappels };