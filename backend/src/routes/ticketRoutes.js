const express = require('express');
const router = express.Router();
const ticketController = require('../controllers/ticketController');

router.post('/print', ticketController.printTicket);
router.get('/status', ticketController.getTurnStatus);

module.exports = router;
