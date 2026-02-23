//Dates

let date = new Date();
//console.log(date.toString());
//console.log(date.toDateString());
//console.log(date.toTimeString());
//console.log(date.toLocaleDateString());
//console.log(date.toLocaleTimeString());

//let myCreationDate = new Date("2026-02-09");
let myCreationDate = new Date(2026 , 1, 9, 5, 52);
//console.log(myCreationDate.toLocaleString());

let myTimeStamp = Date.now();
console.log(myTimeStamp);
console.log(myCreationDate.getTime());
console.log(Math.floor(myTimeStamp / 1000));

let newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth());
console.log(newDate.getDate());

newDate.toLocaleString('default', { month: 'long' });




