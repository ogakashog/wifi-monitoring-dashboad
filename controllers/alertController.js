const db = require('../config/db');

// Get all alerts
exports.list = (req, res) => {
    db.query("SELECT * FROM alerts ORDER BY id DESC", (err, result) => {
        if (err) {
            res.send("Database Error");
        } else {
            res.json(result);
        }
    });
};

// Add new alert
exports.add = (req, res) => {

    let msg = req.body.message;

    console.log("Received alert message:", msg);  // 🔥 ADD THIS

    if (!msg) {
        return res.send("Alert message required");
    }

    db.query(
        "INSERT INTO alerts(message, alert_time) VALUES(?, NOW())",
        [msg],
        (err, result) => {

            if (err) {
                console.log("DB ERROR:", err);   // 🔥 ADD THIS
                return res.send("Error adding alert");
            }

            res.send("Alert Added Successfully");

        }
    );
};


// Delete alert
exports.delete = (req, res) => {

    let id = req.body.id;

    db.query(
        "DELETE FROM alerts WHERE id=?",
        [id],
        (err, result) => {
            if (err) {
                res.send("Error deleting alert");
            } else {
                res.send("Alert Deleted Successfully");
            }
        }
    );
};
