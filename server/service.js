var Service = require('node-windows').Service;
var svc = new Service({
 name:'CustomerS-Backend',
 description: 'Node.js service description goes here.',
 script: 'C:\\Users\\EPSS\\Documents\\projects\\ECPIS\\server'
});

svc.on('install',function(){
 svc.start();
});

svc.install();