console.log("================= 01 LOGIN ATTEMPT VALIDATION ====================");
console.log("");


const readline = require("readline-sync");

let adminUsername = 'admin';
let adminPassword = 1234;

let username = '';
let password = '';
let attempt = 0;

while (attempt < 3) {
    username = readline.question("Enter your username: ");
    password = Number(readline.question("Enter your password: "));

    if(username === adminUsername && password === adminPassword){
        console.log("Login Successful");  
        break;

    }else {

        attempt++;

        if (username !== adminUsername && password !== adminPassword) {
            console.log("Wrong Username and Password!");
        } 
        else if (username !== adminUsername) {
            console.log("Wrong Username!");
        } 
        else {
            console.log("Wrong Password!");
        }

        console.log(`Wrong Credentials! attempt(s) Left:  ${3 - attempt} attempts left`);
    }
}

if(attempt >= 3) console.log("Account Locked");