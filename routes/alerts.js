const express = require('express');
const router = express.Router();
const controller = require('../controllers/alertController');

router.get('/list', controller.list);

// New: add alert manually for testing
router.post('/add', controller.add);

// New: delete alert
router.post('/delete', controller.delete);

module.exports = router;
