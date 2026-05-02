const express = require('express');
const router = express.Router();
const slotController = require('../controllers/slotController');
const authMiddleware = require('../middlewares/authMiddleware');

// PRAT-03-T3 : Lister les créneaux avec filtres (?practitionerId= &date= &statut=)
router.get('/', slotController.getSlots);

// PRAT-03-T2 : Créer un créneau (réservé au praticien)
router.post('/', authMiddleware('praticien'), slotController.createSlot);

// PRAT-03-T4 : Passer le statut à "bloqué"
router.put('/:id/bloquer', authMiddleware('praticien'), slotController.blockSlot);

// PRAT-03-T5 : Supprimer un créneau
router.delete('/:id', authMiddleware('praticien'), slotController.deleteSlot);

module.exports = router;
