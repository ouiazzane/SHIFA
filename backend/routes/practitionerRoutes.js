const express = require('express');
const router = express.Router();
const practitionerController = require('../controllers/practitionerController');

// GET /api/practitioners
router.get('/', practitionerController.getAllPractitioners);

// GET /api/practitioners/:id
router.get('/:id', practitionerController.getPractitionerById);

module.exports = router;
