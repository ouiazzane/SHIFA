const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Personne = require('./models/Personne');
dotenv.config();

async function createParent() {
  await mongoose.connect(process.env.MONGO_URI);
  try {
    const parent = new Personne({
      nom: 'Dupont',
      prenom: 'Marie',
      email: 'marie.dupont@example.com',
      password: 'motdepasse123', // sera hashé automatiquement
      role: 'parent',
      telephone: '0601020304',
      adresse: '12 rue des Lilas, Paris'
    });
    await parent.save();
    console.log('Compte parent créé avec succès !');
  } catch (err) {
    console.error('Erreur lors de la création du parent :', err.message);
  } finally {
    mongoose.disconnect();
  }
}

createParent();
