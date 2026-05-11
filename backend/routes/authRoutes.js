const express = require('express');
const router = express.Router();
const authentificationController = require('../controllers/authentificationController');
const registreController = require('../controllers/registreController');

// Routes d'authentification (Basées sur le diagramme)
router.post('/login', authentificationController.login);
router.post('/logout', authentificationController.logout);

// Routes de registre (Basées sur le diagramme)
router.post('/register/patient', registreController.inscrirePatient);
router.post('/register/praticien', registreController.inscrirePraticien);

module.exports = router;
