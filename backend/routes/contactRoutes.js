const express = require('express');
const router = express.Router();

const { handleContactSubmit, healthCheck } = require('../controllers/contactController');
const validateContact = require('../middleware/validateContact');

router.get('/health', healthCheck);
router.post('/contact', validateContact, handleContactSubmit);

module.exports = router;
