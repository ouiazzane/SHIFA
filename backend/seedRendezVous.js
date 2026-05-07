const mongoose = require('mongoose');
const dotenv = require('dotenv');
const RendezVous = require('./models/Appointment');
const Personne = require('./models/Personne');
const Disponibilite = require('./models/Disponibilite');

dotenv.config();

async function seedRendezVous() {
  await mongoose.connect(process.env.MONGO_URI);

  // Récupérer des IDs existants pour les relations (à adapter selon vos données)
  const patients = await Personne.find({ role: 'patient' }).limit(2);
  const praticiens = await Personne.find({ role: 'praticien' }).limit(2);
  const slots = await Disponibilite.find().limit(2);

  if (patients.length < 1 || praticiens.length < 1 || slots.length < 1) {
    console.log('Pas assez de données pour les relations.');
    process.exit();
  }

  const rendezVousData = [
    {
      patientId: patients[0]._id,
      praticienId: praticiens[0]._id,
      slotId: slots[0]._id,
      date: new Date(),
      heure: '09:00',
      motif: 'Consultation générale',
      statut: 'confirmé'
    },
    {
      patientId: patients[0]._id,
      praticienId: praticiens[1]._id,
      slotId: slots[1]._id,
      date: new Date(),
      heure: '10:00',
      motif: 'Suivi',
      statut: 'annulé'
    },
    {
      patientId: patients[1]._id,
      praticienId: praticiens[0]._id,
      slotId: slots[0]._id,
      date: new Date(),
      heure: '11:00',
      motif: 'Bilan',
      statut: 'en attente'
    },
    {
      patientId: patients[1]._id,
      praticienId: praticiens[1]._id,
      slotId: slots[1]._id,
      date: new Date(),
      heure: '14:00',
      motif: 'Consultation spécialisée',
      statut: 'confirmé'
    },
    {
      patientId: patients[0]._id,
      praticienId: praticiens[0]._id,
      slotId: slots[0]._id,
      date: new Date(),
      heure: '15:00',
      motif: 'Contrôle',
      statut: 'en attente'
    }
  ];

  await RendezVous.deleteMany({});
  await RendezVous.insertMany(rendezVousData);
  console.log('5 rendez-vous de test insérés !');
  mongoose.disconnect();
}

seedRendezVous();
