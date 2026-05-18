// createAdmin.js
// Script pour créer un compte admin local
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const Personne = require('./models/Personne');

async function main() {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/shifa');
  const email = 'admin@example.com';
  const password = 'admin123';
  const exists = await Personne.findOne({ email });
  if (exists) {
    console.log('Admin déjà existant:', exists);
    process.exit(0);
  }
  const admin = new Personne({
    nom: 'Admin',
    prenom: 'Super',
    email,
    password,
    telephone: '0600000000',
    role: 'admin',
    actif: true
  });
  await admin.save();
  console.log('Admin créé:', admin);
  process.exit(0);
}

main();
