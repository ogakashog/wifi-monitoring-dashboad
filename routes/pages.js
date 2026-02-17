const express = require('express');
const router = express.Router();
const path = require('path');

// No default '/' route here – IMPORTANT


router.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/dashboard.html'));
});

router.get('/devices', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/devices.html'));
});

router.get('/alerts', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/alerts.html'));
});

router.get('/logs', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/logs.html'));
});

router.get('/bandwidth', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/bandwidth.html'));
});

router.get('/reports', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/reports.html'));
});

router.get('/settings', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/settings.html'));
});

router.get('/profile', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/profile.html'));
});

router.get('/help', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/help.html'));
});

module.exports = router;
