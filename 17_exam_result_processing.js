console.log("================= 17 EXAM RESULT PROCESSING ====================");
console.log("");

let student = Math.floor(Math.random() * 101);


let passCount = 0;
let failCount = 0;

let highestMarks = student;
let lowestMarks = student;

for (let i = 1; i <= 8; i++) {

    let marks = Math.floor(Math.random() * 101);

    console.log("Student " + i + " Marks: " + marks);

    if (marks >= 50) {
        console.log("Result: Pass");
        console.log("------------------------")
        console.log('');
        passCount++;
    } else {
        console.log("Result: Fail");
        console.log("------------------------")
        console.log('');
        failCount++;
    }

    if (marks > highestMarks) {
        highestMarks = marks;
    }

    if (marks < lowestMarks) {
        lowestMarks = marks;
    }
}

console.log("-------------------------");
console.log("Total Pass Students: " + passCount);
console.log("Total Fail Students: " + failCount);
console.log("Highest Marks: " + highestMarks);
console.log("Lowest Marks: " + lowestMarks);