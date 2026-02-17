const mysql = require('mysql');

const db = mysql.createConnection({
 host:'localhost',
 user:'root',
 password:'',
 database:'wifi_monitor'
});

db.connect(err=>{
    if(err) console.log(err);
    else console.log("DB Connected");
});

module.exports = db;
