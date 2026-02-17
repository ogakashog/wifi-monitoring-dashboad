const model = require('../models/logModel');

exports.list = (req, res) => {
    model.getAll((err, result) => {
        if (err) res.send("Database Error");
        else res.json(result);
    });
};

exports.add = (req, res) => {
    let event = req.body.event;
    let desc = req.body.description;

    model.add(event, desc, (err, result) => {
        if (err) res.send("Error adding log");
        else res.send("Log Added");
    });
};

exports.delete = (req, res) => {
    let id = req.body.id;

    model.delete(id, (err, result) => {
        if (err) res.send("Delete Failed");
        else res.send("Log Deleted");
    });
};

exports.clear = (req, res) => {
    model.clearAll((err, result) => {
        if (err) res.send("Clear Failed");
        else res.send("All Logs Cleared");
    });
};
