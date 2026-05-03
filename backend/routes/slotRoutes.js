const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');

// GET /api/slots?practitionerId=&date=
router.get('/', slotController.getSlots);

module.exports = router;
