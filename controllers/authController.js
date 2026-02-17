const db = require('../config/db');

exports.login = (req, res) => {

    let u = req.body.username;
    let p = req.body.password;

    db.query(
        "SELECT * FROM users WHERE username=? AND password=?",
        [u, p],
        (err, result) => {

            if (result.length > 0) {
                req.session.user = u;
                res.send("success");
            } else {
                res.send("fail");
            }

        }
    );

};
