const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { consulterNotifications } = require('../controllers/controllerNotification');

// GET /api/notifications — admin uniquement (NOTIF-04)
router.get('/', authMiddleware('admin'), consulterNotifications);

module.exports = router;
