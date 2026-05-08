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

// Toutes les routes sont protégées pour s'assurer que seul un patient connecté peut gérer ses RDV
router.post('/', authMiddleware('patient'), creerRendezVous);
router.get('/my', authMiddleware('patient'), consulterMesRendezVous);
router.get('/:id', authMiddleware('patient'), consulterRendezVous);
router.put('/:id', authMiddleware('patient'), modifierRendezVous);
router.delete('/:id', authMiddleware('patient'), annulerRendezVous);

module.exports = router;
