console.log("================= 18 BUS RESERVATION SYSTEM ====================");
console.log("");

let totalSeats = 40;
let bookedSeats = 0;
let availableSeats = 40;

let bookingRequest = 40;

while (bookingRequest > 0 && bookedSeats < totalSeats) {

    if (availableSeats > 0) {
        bookedSeats++;
        availableSeats--;
        console.log('Seat No: ' + bookedSeats + ' is Booked');
        console.log('Available Seats: ' + availableSeats);
        console.log('-------------------------');
    } else {
        console.log("Bus is Full! No More Bookings Allowed.");
        break;
    }
    bookingRequest--;
}

console.log("--------------------------------");
console.log("Total Seats: " + totalSeats);
console.log("Booked Seats: " + bookedSeats);
console.log("Available Seats: " + availableSeats);

if (availableSeats === 0) {
    console.log("Bus is Fully Booked!");
}