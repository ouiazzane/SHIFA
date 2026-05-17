const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const controllerPraticien = require('../controllers/controllerPraticien');

// GET /api/praticien/planning?date=YYYY-MM-DD — consulterPlanning (PRAT-01)
router.get('/planning', authMiddleware('praticien'), controllerPraticien.consulterPlanning);

// GET /api/praticien/stats — consulterStats (PRAT-05)
router.get('/stats', authMiddleware('praticien'), controllerPraticien.consulterStats);

module.exports = router;
