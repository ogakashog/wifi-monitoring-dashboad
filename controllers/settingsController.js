const model = require('../models/settingsModel');

exports.get = (req, res) => {
    model.getSettings((err, result) => {
        if (err) res.send("Error");
        else res.json(result[0]);
    });
};

exports.update = (req, res) => {

    let interval = req.body.interval;
    let email = req.body.email;
    let sound = req.body.sound;

    model.updateSettings(interval, email, sound, (err, result) => {
        if (err) res.send("Update Failed");
        else res.send("Settings Updated Successfully");
    });

};
