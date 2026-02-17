const scanner = require('../utils/nmapScanner');

exports.scan = (req, res) => {

    scanner.scanNetwork((output) => {
        res.send("Network Scan Completed");
    });

};
