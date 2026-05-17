const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const {
  creerRendezVous,
  consulterMesRendezVous,
  consulterRendezVous,
  modifierRendezVous,
  annulerRendezVous
} = require('../controllers/rendezVousController');
const controllerPraticien = require('../controllers/controllerPraticien');

// GET /api/rendezvous/planning?date=... (PRAT-01)
router.get('/planning', authMiddleware('praticien'), controllerPraticien.consulterPlanning);

// Toutes les routes sont protégées pour s'assurer que seul un patient connecté peut gérer ses RDV
router.post('/', authMiddleware('patient'), creerRendezVous);
router.get('/my', authMiddleware('patient'), consulterMesRendezVous);

// PRAT-02: Le praticien doit pouvoir accéder au détail d'un RDV depuis son planning
router.get('/:id', authMiddleware(['patient', 'praticien', 'admin']), consulterRendezVous);
router.put('/:id', authMiddleware(['patient', 'praticien', 'admin']), modifierRendezVous);
router.delete('/:id', authMiddleware(['patient', 'praticien', 'admin']), annulerRendezVous);
module.exports = router;
