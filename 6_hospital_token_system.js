console.log("================= 06 HOSPITAL TOKEN SYSTEM ====================");
console.log("");

let patient = 1;

for(patient; patient <= 100; patient++ ) {
    let patientToken = Math.floor(Math.random() * 101);
    console.log(`Token Number: ${patientToken} 
        Patient Number: ${patient}`);
};