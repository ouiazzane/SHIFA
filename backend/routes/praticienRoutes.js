const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const controllerPraticien = require('../controllers/controllerPraticien');

// --- Routes publiques (côté patients) ---
// GET /api/practitioners — Liste des praticiens
router.get('/', controllerPraticien.consulterPraticiens);

// --- Routes privées (côté praticien connecté) ---
// GET /api/praticien/planning?date=YYYY-MM-DD — consulterPlanning (PRAT-01)
router.get('/planning', authMiddleware('praticien'), controllerPraticien.consulterPlanning);

// GET /api/praticien/stats — consulterStats (PRAT-05)
router.get('/stats', authMiddleware('praticien'), controllerPraticien.consulterStats);

// GET /api/practitioners/:id — Profil d'un praticien (doit être APRES /planning et /stats)
router.get('/:id', controllerPraticien.consulterProfilPraticien);

module.exports = router;
