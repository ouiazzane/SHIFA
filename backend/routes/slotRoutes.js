const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');
const authMiddleware = require('../middlewares/authMiddleware');

// GET /api/slots?practitionerId=&date= (public)
router.get('/', slotController.getSlots);

// POST /api/slots (praticien authentifié uniquement)
router.post('/', authMiddleware('praticien'), slotController.createSlot);

// UPDATE STATUS فقط
router.put(
  '/:id/status',
  authMiddleware('praticien'),
  slotController.updateSlotStatus
);

// UPDATE FULL SLOT (date + heures)
router.put(
  '/:id',
  authMiddleware('praticien'),
  slotController.updateSlot
);

// DELETE /api/slots/:id (praticien authentifié uniquement)
router.delete('/:id', authMiddleware('praticien'), slotController.deleteSlot);

module.exports = router;