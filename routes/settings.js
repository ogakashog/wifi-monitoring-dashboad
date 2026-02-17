const express = require('express');
const router = express.Router();
const controller = require('../controllers/settingsController');

router.get('/get', controller.get);
router.post('/update', controller.update);

module.exports = router;
