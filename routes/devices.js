const express = require('express');
const router = express.Router();
const controller = require('../controllers/deviceController');

router.get('/list', controller.list);
router.post('/add', controller.add);
router.post('/delete', controller.delete);

module.exports = router;
router.get('/list', (req, res) => {
    db.query("SELECT * FROM devices", (err, result) => {
        if (err) throw err;
        res.json(result);
    });
});
