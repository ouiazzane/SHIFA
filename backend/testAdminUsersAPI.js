// testAdminUsersAPI.js
// Script de test pour la gestion des utilisateurs (praticien et patient)
const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/admin/users';
const ADMIN_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZhMGI4ZTA1ZDQ4ZTgzYWNhZmY3ZWE4NCIsInJvbGUiOiJhZG1pbiIsImlhdCI6MTc3OTE0MjU1MSwiZXhwIjoxNzc5MjI4OTUxfQ.erh0oDqjC2RboNSYkOhDpsFZMF9tlNJNG0xiuySjDQY';

async function createPraticien() {
  try {
    const res = await axios.post(BASE_URL, {
      nom: 'Dupont',
      prenom: 'Jean',
      email: 'jean.dupont@example.com',
      password: 'azerty123',
      telephone: '0600000000',
      specialite: 'Cardiologie',
      numeroOrdre: '12345',
      bio: 'Cardiologue expérimenté',
      anneesExperience: 10,
      role: 'praticien'
    }, {
      headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
    });
    console.log('Praticien créé:', res.data);
    return res.data.user._id;
  } catch (err) {
    console.error('Erreur création praticien:', err.response?.data || err.message);
  }
}

async function createPatient() {
  try {
    const res = await axios.post(BASE_URL, {
      nom: 'Martin',
      prenom: 'Claire',
      email: 'claire.martin@example.com',
      password: 'azerty123',
      telephone: '0700000000',
      adresse: '1 rue de Paris',
      role: 'patient'
    }, {
      headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
    });
    console.log('Patient créé:', res.data);
    return res.data.user._id;
  } catch (err) {
    console.error('Erreur création patient:', err.response?.data || err.message);
  }
}

async function updateUser(id) {
  try {
    const res = await axios.put(`${BASE_URL}/${id}`, {
      telephone: '0611111111',
      bio: 'Bio modifiée'
    }, {
      headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
    });
    console.log('Utilisateur modifié:', res.data);
  } catch (err) {
    console.error('Erreur modification:', err.response?.data || err.message);
  }
}

async function deleteUser(id) {
  try {
    const res = await axios.delete(`${BASE_URL}/${id}`, {
      headers: { Authorization: `Bearer ${ADMIN_TOKEN}` }
    });
    console.log('Utilisateur supprimé:', res.data);
  } catch (err) {
    console.error('Erreur suppression:', err.response?.data || err.message);
  }
}

(async () => {
  const praticienId = await createPraticien();
  const patientId = await createPatient();
  if (praticienId) await updateUser(praticienId);
  if (patientId) await deleteUser(patientId);
})();
