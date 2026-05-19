const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const controllerPraticien = require('../controllers/controllerPraticien');


// =====================
// ROUTES PROTÉGÉES (IMPORTANT D'ABORD)
// =====================

// planning
router.get(
  '/planning',
  authMiddleware('praticien'),
  controllerPraticien.consulterPlanning
);

// stats
router.get(
  '/stats',
  authMiddleware('praticien'),
  controllerPraticien.consulterStats
);


// =====================
// ROUTES PUBLIQUES
// =====================

// liste praticiens
router.get(
  '/',
  controllerPraticien.consulterPraticiens
);

// profil praticien
router.get(
  '/:id',
  controllerPraticien.consulterProfilPraticien
);

module.exports = router;
