const express = require('express');
const router = express.Router();
const controller = require('../controllers/authController');

router.post('/login', controller.login);
router.get('/logout', (req, res) => {

    req.session.destroy(() => {
        res.send("Logged out successfully");
    });

});


module.exports = router;

