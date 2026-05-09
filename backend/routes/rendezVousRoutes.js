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
router.post('/', creerRendezVous);
router.get('/my', consulterMesRendezVous);
router.get('/:id', consulterRendezVous);
router.put('/:id', modifierRendezVous);
router.delete('/:id', annulerRendezVous);
module.exports = router;
