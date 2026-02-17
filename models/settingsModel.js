const db = require('../config/db');

exports.getSettings = (cb) => {
    db.query("SELECT * FROM settings LIMIT 1", cb);
};

exports.updateSettings = (interval, email, sound, cb) => {
    db.query(
        "UPDATE settings SET scan_interval=?, email_alert=?, sound_alert=? WHERE id=1",
        [interval, email, sound],
        cb
    );
    db.query(
 "INSERT INTO logs(event, description, log_time) VALUES('SETTINGS', 'Settings updated by admin', NOW())"
);

};
