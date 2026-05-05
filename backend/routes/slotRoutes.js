const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');
const authMiddleware = require('../middlewares/authMiddleware');

// GET /api/slots?practitionerId=&date= (public)
router.get('/', slotController.getSlots);

// POST /api/slots (praticien authentifié uniquement)
router.post('/', authMiddleware('praticien'), slotController.createSlot);

// PUT /api/slots/:id (praticien authentifié uniquement)
router.put('/:id', authMiddleware('praticien'), slotController.updateSlotStatus);

// DELETE /api/slots/:id (praticien authentifié uniquement)
router.delete('/:id', authMiddleware('praticien'), slotController.deleteSlot);

module.exports = router;