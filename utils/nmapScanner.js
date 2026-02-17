let io;

exports.setSocket = function (socketio) {
    io = socketio;
};

const { exec } = require('child_process');
const db = require('../config/db');

exports.scanNetwork = function (callback) {

    // First mark ALL devices as Offline
    db.query("UPDATE devices SET status='Offline'");

    exec("nmap -sn 192.168.1.0/24", (err, stdout) => {

        let lines = stdout.split("\n");

        let currentIP = "";
        let currentMAC = "";

        lines.forEach(line => {

            if (line.includes("Nmap scan report for")) {
                currentIP = line.split(" ").pop();
            }

            if (line.includes("MAC Address")) {

                currentMAC = line.split(" ")[2];

                // Check if device already exists
                db.query(
                    "SELECT * FROM devices WHERE mac=?",
                    [currentMAC],
                    (err, result) => {

                        if (result.length > 0) {

                            // Update existing device as ONLINE
                            db.query(
                                "UPDATE devices SET status='Online', last_seen=NOW() WHERE mac=?",
                                [currentMAC]
                            );

                        } else {

                            // Insert new device
                            db.query(
                                "INSERT INTO devices(ip, mac, name, status, last_seen) VALUES(?, ?, ?, 'Online', NOW())",
                                [currentIP, currentMAC, "Unknown Device"],
                                () => {
                                    if (io) {
                                        io.emit('newDevice', {
                                            ip: currentIP,
                                            mac: currentMAC
                                        });
                                    }
                                }
                            );
                            db.query(
                                "INSERT INTO logs(event, description, log_time) VALUES('SCAN', 'New device detected: " + currentIP + "', NOW())"
                            );



                            // Generate alert for new device
                            db.query(
                                "INSERT INTO alerts(message, alert_time) VALUES(?, NOW())",
                                [`New Device Detected: ${currentIP}`]
                            );


                        }

                    }
                );

            }

        });

        callback(stdout);

    });

};
