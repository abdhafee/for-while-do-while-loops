console.log("================= 08 ONLINE ORDER TRACKING ====================");
console.log("");

let orderStatus = "Ordered";

while (orderStatus !== "Delivered") {

    if (orderStatus === "Ordered") {
        console.log("Order Status: Ordered");
        orderStatus = "Processing";

    } else if (orderStatus === "Processing") {
        console.log("Order Status: Processing");
        orderStatus = "Shipped";

    } else if (orderStatus === "Shipped") {
        console.log("Order Status: Shipped");
        orderStatus = "Out for Delivery";

    } else if (orderStatus === "Out for Delivery") {
        console.log("Order Status: Out for Delivery");
        orderStatus = "Delivered";
    }
}

console.log("Order Status: Delivered");
console.log("Your Order Has Been Successfully Delivered!");