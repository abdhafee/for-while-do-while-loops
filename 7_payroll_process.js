console.log("================= 07 PAYROLL PROCESS ====================");
console.log("");

let employees = [
    { name: "John", salary: 50000, status: "Active" },
    { name: "David", salary: 60000, status: "Inactive" },
    { name: "Sarah", salary: 45000, status: "Active" },
    { name: "Mike", salary: 55000, status: "Active" }
];

let totalExpense = 0;

for (let i = 0; i < employees.length; i++) {
    if (employees[i].status === "Inactive") {
        console.log("Inactive Employee: " + employees[i].name);
        console.log("Salary Skipped to Inactive Employee: LKR 0.00");
        console.log("------------------------------------------------");
        console.log('');
        continue;

    } else if(employees[i].status === "Active") {
        console.log("Inactive Employee: " + employees[i].name);
        console.log("Salary Creditied to Employee: LKR " + employees[i].salary);
        console.log("------------------------------------------------");
        console.log('');
    }
    
    totalExpense += employees[i].salary;
}
console.log("Total Expenses: LKR "+totalExpense);