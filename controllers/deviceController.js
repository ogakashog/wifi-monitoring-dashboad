const model = require('../models/deviceModel');

// List devices
exports.list = (req, res) => {
    model.getAll((err, result) => {
        if (err) res.send("Database Error");
        else res.json(result);
    });
};

// Add device
exports.add = (req, res) => {

    let ip = req.body.ip;
    let mac = req.body.mac;
    let name = req.body.name;

    if (!ip || !mac || !name) {
        return res.send("All fields required");
    }

    model.add(ip, mac, name, (err, result) => {

        if(result === "exists"){
            res.send("Device already exists");
        }
        else if (err) {
            res.send("Error adding device");
        }
        else {
            res.send("Device Added Successfully");
        }

    });
};


// Delete device
exports.delete = (req, res) => {

    let id = req.body.id;

    model.delete(id, (err, result) => {
        if (err) res.send("Error deleting device");
        else res.send("Device Deleted Successfully");
    });
};
