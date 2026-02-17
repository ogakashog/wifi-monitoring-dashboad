const express = require('express');
const router = express.Router();
const controller = require('../controllers/logController');

router.get('/list', controller.list);
router.post('/add', controller.add);
router.post('/delete', controller.delete);
router.post('/clear', controller.clear);

module.exports = router;
