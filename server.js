
const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');

const app = express();
const http = require('http').createServer(app);
const io = require('socket.io')(http);

app.set('io', io);
const PORT = 3000; 

app.use(express.static('public'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

app.use(session({secret:'wifi-secret',resave:false,saveUninitialized:true}));

app.get('/',(req,res)=>res.sendFile(__dirname+'/views/login.html'));

app.use('/auth', require('./routes/auth'));
app.use('/scan', require('./routes/scan'));
app.use('/devices', require('./routes/devices'));
app.use('/alerts', require('./routes/alerts'));
app.use('/logs', require('./routes/logs'));
app.use('/bandwidth', require('./routes/bandwidth'));
app.use('/reports', require('./routes/reports'));
app.use('/settings', require('./routes/settings'));
app.use('/pages', require('./routes/pages'));

const scanner = require('./utils/nmapScanner');
scanner.setSocket(io);


// Auto scan every 60 seconds
setInterval(() => {
    scanner.scanNetwork(()=>{});
}, 60000);

;


http.listen(PORT, ()=>{

    console.log("======================================");
    console.log("Server Started Successfully");
    console.log("Database Connected");
    console.log("Open Portal: http://localhost:3000");
    console.log("======================================");
});


