const model = require('../models/bandwidthModel');

// List records
exports.list = (req, res) => {
    model.getAll((err, result) => {
        if (err) res.send("Database Error");
        else res.json(result);
    });
};

// Add record
exports.add = (req, res) => {

    let ip = req.body.ip;
    let usage = req.body.usage;

    if (!ip || !usage) {
        return res.send("All fields required");
    }

    model.add(ip, usage, (err, result) => {

        if (result === "exists") {
            res.send("Same bandwidth data already exists");
        }
        else if (err) {
            res.send("Error adding bandwidth data");
        }
        else {
            res.send("Bandwidth Data Added Successfully");
        }

    });
};

// Delete record
exports.delete = (req, res) => {

    let id = req.body.id;

    model.delete(id, (err, result) => {
        if (err) res.send("Error deleting record");
        else res.send("Record Deleted Successfully");
    });
};
