/* LOAD KPI DATA */
fetch('/devices/list')
.then(res => res.json())
.then(data => {

    let total = data.length;
    let online = data.filter(d => d.status === 'Online').length;
    let offline = total - online;

    document.getElementById("totalDevices").innerText = total;
    document.getElementById("onlineDevices").innerText = online;
    document.getElementById("offlineDevices").innerText = offline;

});

/* LOAD ALERT COUNT */
fetch('/alerts/list')
.then(res => res.json())
.then(data => {
    document.getElementById("totalAlerts").innerText = data.length;
});

/* BANDWIDTH CHART */
fetch('/bandwidth/list')
.then(res => res.json())
.then(data => {

    let labels = data.map(d => d.ip);
    let values = data.map(d => d.usage);

    new Chart(document.getElementById("bandwidthChart"), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Usage (MB)',
                data: values,
                borderWidth: 2,
                fill: false
            }]
        }
    });

});

/* DEVICE STATUS PIE CHART */
fetch('/devices/list')
.then(res => res.json())
.then(data => {

    let online = data.filter(d => d.status === 'Online').length;
    let offline = data.filter(d => d.status === 'Offline').length;

    new Chart(document.getElementById("deviceChart"), {
        type: 'pie',
        data: {
            labels: ['Online', 'Offline'],
            datasets: [{
                data: [online, offline]
            }]
        }
    });

});
