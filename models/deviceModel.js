const db = require('../config/db');

// Get all devices
exports.getAll = (cb) => {
    db.query("SELECT * FROM devices ORDER BY id ASC", cb);
};

// Add new device
exports.add = (ip, mac, name, cb) => {

    // First check if MAC already exists
    db.query("SELECT * FROM devices WHERE mac=?", [mac], (err, result) => {

        if(result.length > 0){
            cb(null, "exists");
        }
        else{
            db.query(
                "INSERT INTO devices(ip, mac, name, status, last_seen) VALUES(?, ?, ?, 'Online', NOW())",
                [ip, mac, name],
                cb
            );
        }

    });

};


// Delete device
exports.delete = (id, cb) => {
    db.query("DELETE FROM devices WHERE id=?", [id], cb);
};
