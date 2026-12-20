console.log("================= 05 SCHOOL MARKS ENTRY ====================");
console.log("");

let studentCount = 1;

let total = 0;
let average = 0;
let passCount = 0;
let failCount = 0;

for (studentCount; studentCount <= 10; studentCount++) {

    let tamilMarks = Math.floor(Math.random() * 101);
    let englishMarks = Math.floor(Math.random() * 101);
    let mathsMarks = Math.floor(Math.random() * 101);
    let scienceMarks = Math.floor(Math.random() * 101);

    console.log(
        'Student: ' + studentCount +
        ' Subject Marks: Tamil: ' + tamilMarks +
        ' English: ' + englishMarks +
        ' Maths: ' + mathsMarks +
        ' Science: ' + scienceMarks
    );
    
    console.log("----------------------------------------------------------------------");
    console.log('');

    total = tamilMarks + englishMarks + mathsMarks + scienceMarks;
    average = total / 4;

    console.log('Student: ' + studentCount + ' Total Marks: ' + total);
    console.log("-----------------------------------------------");
    console.log('');

    console.log('Student: ' + studentCount + ' Average Marks: ' + average);
    console.log("-----------------------------------------------");
    console.log('');

    if (average >= 50) {
        console.log('Result: Pass');
        console.log("");
        passCount++;

    } else {
        console.log('Result: Fail');
        console.log("");
        failCount++;
    }
}

console.log("========== FINAL RESULTS ==========");
console.log("Total Students: 10");
console.log("Pass Count: " + passCount);
console.log("Fail Count: " + failCount);