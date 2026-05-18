const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const horairesCabinetController = require('../controllers/horairesCabinetController');
const authMiddleware = require('../middlewares/authMiddleware');

// Toutes les routes protégées par le middleware admin
router.use(authMiddleware('admin'));


// Gestion des utilisateurs (praticien et patient)
router.post('/users', adminController.createUser);
router.put('/users/:id', adminController.updateUser);
router.delete('/users/:id', adminController.deleteUser);

// Enregistrer un rapport/statistique
router.post('/rapport', adminController.saveRapport);

// Stats globales RDV et taux d'occupation
router.get('/stats', adminController.getStats);

// Stats par praticien
router.get('/stats/praticiens', adminController.getStatsPraticiens);

// Horaires cabinet
router.get('/horaires', horairesCabinetController.getHoraires);
router.post('/horaires', horairesCabinetController.saveHoraires);


// Enregistrer un rapport/statistique
router.post('/rapport', adminController.saveRapport);
// Stats globales RDV et taux d'occupation
router.get('/stats', adminController.getStats);
// Stats par praticien
router.get('/stats/praticiens', adminController.getStatsPraticiens);

// Créer un praticien
router.post('/praticiens', adminController.createPraticien);

// Modifier un praticien
router.put('/praticiens/:id', adminController.updatePraticien);

// Désactiver un praticien (actif: false)
router.put('/praticiens/:id/desactiver', adminController.desactiverPraticien);

module.exports = router;
