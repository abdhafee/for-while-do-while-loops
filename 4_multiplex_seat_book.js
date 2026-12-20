console.log("================= 04 MULTIPLEX SEAT BOOKING ====================");
console.log("");

const input = require("readline-sync");

let totalSeat = 50;
let bookedSeat = 0;
let availableSeat = 50;

let seats = [];

while (bookedSeat < totalSeat) {

    let seat = Number(input.question("Enter Seat Number (1-50): "));

    if (seat < 1 || seat > 50) {

        console.log("Invalid Seat Number!");

    } else if (seats[seat] === true) {
        console.log(`Seat Number ${seat} is already booked!`);

    } else {
        seats[seat] = true;

        bookedSeat++;
        availableSeat--;

        console.log(`Seat Number ${seat} is booked!`);
        console.log(`Available Seats: ${availableSeat}`);
    }

    if (availableSeat === 0) {
        console.log("All Seats are booked!");
        break;
    }
}