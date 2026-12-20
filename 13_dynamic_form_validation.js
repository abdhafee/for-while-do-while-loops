console.log("================= 13 DYNAMIC FORM VALIDATION ====================");
console.log("");

let name = 'David';
let age = 20;
let phoneNo = '0771234567';

let missingField = 0;

for (let i = 1; i <= 1; i++) {
    if (name === '') {
        console.log('Name is Required');
        console.log('');
        missingField++;

    } if (age === 0) {
        console.log('Age is Required');
        console.log('');
        missingField++;

    } if (phoneNo === '') {
        console.log('Phone Number is Required');
        console.log('');
        missingField++;
    }

    if (name === 'David' && age === 20 && phoneNo === '0771234567') {
        console.log('Name is: ' + name);
        console.log('Age is: ' + age);
        console.log('Phone Number is: ' + phoneNo);
        console.log('Form Submitted');
        console.log('----------------------------------');
        console.log('');
    }
}
console.log('Total Missing Field: '+missingField);