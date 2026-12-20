console.log("================= 11 MONTHLY LOAN EMI REMINDER ====================");
console.log("");

let loanAmount = 500000;
let monthlyEMI = 25000;

for (let month = 1; month <= 12; month++) {

    console.log("Month: " + month);
    console.log("Loan EMI Reminder: Please Pay LKR " + (loanAmount + monthlyEMI));
    console.log("--------------------------------");
}

console.log(`12 months of EMI reminders completed! 
Please pay your due amount. If you can't pay, 
Additional penalty of LKR 5,000/= will be added next year.`);