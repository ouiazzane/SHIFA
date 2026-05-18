require('dotenv').config();
const mongoose = require('mongoose');
const Personne = require('./models/Personne');
const RendezVous = require('./models/RendezVous');
const Disponibilite = require('./models/Disponibilite');
const Notification = require('./models/Notification');
const Rapport = require('./models/Rapport');

const bcrypt = require('bcryptjs');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Nettoyage
  await Personne.deleteMany({});
  await RendezVous.deleteMany({});
  await Disponibilite.deleteMany({});
  await Notification.deleteMany({});
  await Rapport.deleteMany({});

  // Hash du mot de passe pour les comptes de test
  const hashedPassword = await bcrypt.hash('azerty', 10);

  // Praticiens
  const praticiens = await Personne.insertMany([
    {
      nom: 'Dupont', prenom: 'Jean', telephone: '0601020304', email: 'jean.dupont@cabinet.fr', password: hashedPassword, role: 'praticien', specialite: 'Pédiatre', numeroOrdre: '123456', bio: 'Pédiatre expérimenté.', photo: 'https://randomuser.me/api/portraits/men/1.jpg', anneesExperience: 15
    },
    {
      nom: 'Martin', prenom: 'Claire', telephone: '0602030405', email: 'claire.martin@cabinet.fr', password: hashedPassword, role: 'praticien', specialite: 'Généraliste', numeroOrdre: '654321', bio: 'Médecin généraliste.', photo: 'https://randomuser.me/api/portraits/women/2.jpg', anneesExperience: 10
    }
  ]);

  // Patients
  const patients = await Personne.insertMany([
    {
      nom: 'Durand', prenom: 'Paul', telephone: '0611223344', email: 'paul.durand@mail.fr', password: hashedPassword, role: 'patient', adresse: '1 rue de Paris'
    },
    {
      nom: 'Lefevre', prenom: 'Sophie', telephone: '0622334455', email: 'sophie.lefevre@mail.fr', password: hashedPassword, role: 'patient', adresse: '2 avenue de Lyon'
    }
  ]);

  // Disponibilités
  const dispo1 = await Disponibilite.create({
    date: new Date('2026-05-10'),
    heureDebut: '09:00',
    heureFin: '12:00',
    praticien: praticiens[0]._id,
    statut: 'libre'
  });
  const dispo2 = await Disponibilite.create({
    date: new Date('2026-05-11'),
    heureDebut: '14:00',
    heureFin: '17:00',
    praticien: praticiens[1]._id,
    statut: 'libre'
  });

  // RendezVous
  const rdv1 = await RendezVous.create({
    date: new Date('2026-05-10'),
    heure: '09:30',
    motif: 'Consultation enfant',
    statut: 'confirmé',
    patientId: patients[0]._id,
    praticienId: praticiens[0]._id,
    slotId: dispo1._id
  });

  // Notification
  await Notification.create({
    type: 'rappel',
    message: 'N’oubliez pas votre rendez-vous demain !',
    dateEnvoi: new Date('2026-05-09'),
    personne: patients[0]._id
  });

  // Rapport
  await Rapport.create({
    dateGeneration: new Date('2026-05-12'),
    type: 'hebdomadaire',
    tauxOccupation: 0.8,
    nombreRendezVous: 12,
    description: 'Semaine chargée',
    praticien: praticiens[0]._id
  });

  console.log('Toutes les collections sont peuplées !');
  await mongoose.disconnect();
};

run();
