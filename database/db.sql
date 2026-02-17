CREATE DATABASE wifi_monitor;
USE wifi_monitor;

CREATE TABLE users(
 id INT PRIMARY KEY AUTO_INCREMENT,
 username VARCHAR(50),
 password VARCHAR(50)
);

INSERT INTO users(username,password) VALUES('admin','admin123');

CREATE TABLE devices(
 id INT PRIMARY KEY AUTO_INCREMENT,
 ip VARCHAR(50),
 mac VARCHAR(50),
 name VARCHAR(100),
 status VARCHAR(20),
 last_seen DATETIME
);

CREATE TABLE alerts(
 id INT PRIMARY KEY AUTO_INCREMENT,
 message VARCHAR(200),
 alert_time DATETIME
);

CREATE TABLE logs(
 id INT PRIMARY KEY AUTO_INCREMENT,
 event VARCHAR(100),
 description VARCHAR(200),
 log_time DATETIME
);

CREATE TABLE bandwidth(
 id INT PRIMARY KEY AUTO_INCREMENT,
 ip VARCHAR(50),
 bandwidth_usage VARCHAR(50),
 record_time DATETIME
);
CREATE TABLE settings(
 id INT PRIMARY KEY AUTO_INCREMENT,
 scan_interval INT,
 email_alert INT,
 sound_alert INT
);

INSERT INTO settings(scan_interval, email_alert, sound_alert)
VALUES(5, 0, 1);

