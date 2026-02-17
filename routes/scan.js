const express = require('express');
const router = express.Router();

router.get('/live', require('../controllers/scanController').scan);

module.exports = router;
