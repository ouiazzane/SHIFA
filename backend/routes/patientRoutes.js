const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const controllerPatient = require('../controllers/controllerPatient');

// GET /api/patients/:id — consulterPatient (PRAT-02)
// Accessible uniquement par un praticien connecté
router.get('/:id', authMiddleware('praticien'), controllerPatient.consulterPatient);

module.exports = router;
