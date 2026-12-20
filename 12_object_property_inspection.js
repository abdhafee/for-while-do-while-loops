console.log("================= 12 OBJECT PROPERTY INSPECTION ====================");
console.log("");

let user = [
    {
        id : 1,
        name : "Nimal",
        age : 34,
        address : "Galle"
    },

    {
        id : 2,
        name : "Sunil",
        age : 32,
        address : "Matara"
    },

    {
        id : 3,
        name : "Amal",
        age : 24,
        address : "Colombo"
    }
];

for(let i=0; i< user.length; i++){
    const users = user[i];

    console.log('Object Key: '+ Object.keys(users));
    console.log('Object Values: '+ Object.values(users));
    console.log('Key Value Pairs: '+ Object.entries(users));
    console.log('--------------------------------------');
    console.log('');
}
