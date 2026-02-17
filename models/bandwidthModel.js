const db = require('../config/db');

// Get all records - latest first
exports.getAll = (cb) => {
    db.query("SELECT * FROM bandwidth ORDER BY id ASC", cb);
};


// Add new bandwidth record (with duplicate check)
exports.add = (ip, usage, cb) => {

    db.query(
        "SELECT * FROM bandwidth WHERE ip=? ORDER BY id ASC LIMIT 1",
        [ip],
        (err, result) => {

            // If same usage already exists, don’t insert again
            if (result.length > 0 && result[0].bandwidth_usage == usage) {
                cb(null, "exists");
            } else {
                db.query(
                    "INSERT INTO bandwidth(ip, bandwidth_usage, record_time) VALUES(?, ?, NOW())",
                    [ip, usage],
                    cb
                );
            }
        }
    );
};

// Delete record
exports.delete = (id, cb) => {
    db.query("DELETE FROM bandwidth WHERE id=?", [id], cb);
};
