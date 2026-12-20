console.log("================= 02 ATM CASH WITHDRAWAL ====================");
console.log("");

const input = require("readline-sync");

let amount = 0;
let balance = 50000;

do {
    amount = Number(input.question("Enter Amount to Withdraw: "));

    if (amount >= balance) {
        console.log("Inefficient Balance");
        console.log("Balance is LKR 0.00");
        break;

    } else {
        if (amount < balance) { 
            balance = balance - amount;
            console.log("Please take your cash");
            console.log(`Your Balance is: LKR ${balance}`);
        }
    }

    if (amount === null || Number(amount) === 0) {
        console.log("Thank you for using the ATM. Goodbye!");
        break;
    }

    if (isNaN(amount) || amount < 0) {
        console.log("Invalid amount. Please enter a positive number.");
        break;
    }

    if (amount % 100 !== 0) {
        console.log("Enter Amount in hundreds");
        break;
    }

} while (balance >= 0)