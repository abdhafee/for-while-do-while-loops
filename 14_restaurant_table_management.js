console.log("================= 14 RESTAURANT TABLE MANAGEMENT ====================");
console.log("");

let table = 1;

let occupiedTable = 0;
let availableTable = 10;

let totalFreeTable = 0;

while(table <= 10){ 
    console.log('Total Table: '+table);

    if(table <= 5){
        occupiedTable++;
        availableTable--;
        console.log('Table '+ table + ' is Booked');
        console.log('---------------------------------');

    }else{
        console.log('Available Tables: ' + availableTable);
        console.log('---------------------------------');
    }
    table++;
}

totalFreeTable = availableTable;

console.log('');
console.log('Total Occupied Tables: ' + occupiedTable);
console.log('Total Free Tables: ' + totalFreeTable);