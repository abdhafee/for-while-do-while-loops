console.log("================= 16 E-COMMERCE DISCOUNT CALCULATOR ====================");
console.log("");

let shirtQty = 1;
let price = 1500;

let subtotal = 0;
let discount = 0.10;
let discountAmount = 0;
let grandTotal = 0;

console.log('Buy More Than 2 and Get 10% Discount');
console.log('');

while (shirtQty <= 10) {
    console.log('Shirt Quantity: ' + shirtQty);
    subtotal = shirtQty * price;

    if (shirtQty < 3) {
        discountAmount = 0;
        grandTotal = subtotal;
        console.log('Sub Total: LKR ' + subtotal);
        console.log('Discount: 0%');
        console.log('Payable Amount: LKR ' + grandTotal.toFixed(2));
        console.log('-------------------------------------');
        console.log('');
    } else {
        discountAmount = subtotal * discount;
        console.log('Sub Total: LKR ' + subtotal);
        grandTotal = subtotal - discountAmount;
        console.log('Discount: 10%');
        console.log('Discount Amount: LKR ' + discountAmount);
        console.log('Payable Amount: LKR ' + grandTotal.toFixed(2));
        console.log('--------------------------------------');
    }
    shirtQty++
}