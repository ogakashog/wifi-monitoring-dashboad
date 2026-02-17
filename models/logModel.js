const db = require('../config/db');

exports.getAll = (cb) => {
    db.query("SELECT * FROM logs ORDER BY id DESC", cb);
};

exports.add = (event, description, cb) => {
    db.query(
        "INSERT INTO logs(event, description, log_time) VALUES(?, ?, NOW())",
        [event, description],
        cb
    );
};

exports.delete = (id, cb) => {
    db.query("DELETE FROM logs WHERE id=?", [id], cb);
};

exports.clearAll = (cb) => {
    db.query("DELETE FROM logs", cb);
};
