console.log("================= 15 SERVER HEALTH MONITORING ====================");
console.log("");

let serverStatus = 'Online';
let count = 1;

while (serverStatus === 'Online') {
    console.log('Server Status: ' + serverStatus + '...');
    console.log('Ping #' + count + ' - Server is Running! ');
    console.log('-------------------------------------');
    console.log('');
    count++;

    if (count > 5) {
        serverStatus = 'Offline';
    }
}

console.log('Server Status: ' + serverStatus + '...');
console.log('Error: Server is not responding...');
console.log('-------------------------------------');
console.log('Server Monitoring Stopped!');