console.log("================= 10 WAREHOUSE STOCK AUDIT ====================");
console.log("");

let products = 1;

let lowStock = 0;
let totalQuantity = 0;

for(products; products > 0; products--){

    let tShirtQty = Math.floor(Math.random()*10)+1;
    let trouserQty = Math.floor(Math.random()*10)+1;
    let shirtQty = Math.floor(Math.random()*10)+1;
    lowStock++

    console.log('Products 01:- Quantity: T-Shirt : '+tShirtQty);
    console.log('Products 02:- Quantity: Trouser : '+trouserQty);
    console.log('Products 03:- Quantity: Shirt : '+shirtQty);

    if(tShirtQty <= 3){
        lowStock = tShirtQty;
        console.log('T-Shirt Stock is Low: ' +lowStock);
    }
    
    if(trouserQty <= 3){
        lowStock = trouserQty;
        console.log('Trouser Stock is Low: ' +lowStock);
    }
    
    if(shirtQty <= 3){
        lowStock = shirtQty;
        console.log('Shirt Stock is Low: ' +lowStock);
    }

    if(tShirtQty <= 3 && trouserQty <= 3 && shirtQty <= 3){
        lowStock = tShirtQty + trouserQty + shirtQty;  
        console.log('Low Stock Product(s): ' +lowStock);
    }

    totalQuantity = tShirtQty + trouserQty + shirtQty;  
    console.log('Total Quantity: '+totalQuantity);
}