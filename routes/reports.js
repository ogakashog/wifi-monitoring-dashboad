const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { Parser } = require('json2csv');
const PDFDocument = require('pdfkit');

router.get('/csv/:type', (req, res) => {

    let type = req.params.type;

    db.query("SELECT * FROM " + type, (err, result) => {

        if (err) {
            return res.send("Database Error");
        }

        // FIX: Handle empty table case
        if (result.length === 0) {
            return res.send("No data available in " + type + " table to generate CSV report.");
        }

        const json2csvParser = new Parser();
        const csv = json2csvParser.parse(result);

        res.header('Content-Type', 'text/csv');
        res.attachment(type + "_report.csv");
        res.send(csv);

    });

});

router.get('/pdf/:type', (req, res) => {

    let type = req.params.type;

    db.query("SELECT * FROM " + type, (err, result) => {

        if (err) {
            return res.send("Database Error");
        }

        // FIX: Handle empty table case
        if (result.length === 0) {
            return res.send("No data available in " + type + " table to generate PDF report.");
        }

        const doc = new PDFDocument();

        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'attachment; filename=' + type + '_report.pdf');

        doc.pipe(res);

        doc.fontSize(20).text(type + " Report", { align: 'center' });
        doc.moveDown();

        result.forEach(r => {
            doc.fontSize(12).text(JSON.stringify(r));
            doc.moveDown();
        });

        doc.end();

    });

});

module.exports = router;
