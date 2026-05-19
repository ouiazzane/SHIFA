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

// créer RDV (patient)
router.post(
  '/',
  authMiddleware('patient'),
  creerRendezVous
);

// mes RDV (patient)
router.get(
  '/my',
  authMiddleware('patient'),
  consulterMesRendezVous
);

// détail RDV (multi rôles)
router.get(
  '/:id',
  authMiddleware(['patient', 'praticien', 'admin']),
  consulterRendezVous
);

router.put(
  '/:id',
  authMiddleware(['patient', 'praticien', 'admin']),
  modifierRendezVous
);

router.delete(
  '/:id',
  authMiddleware(['patient', 'praticien', 'admin']),
  annulerRendezVous
);

module.exports = router;