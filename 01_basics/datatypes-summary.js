// primitive

// 7 types of primitive data types in JavaScript : 
// string,number,boolean,null,undefined, symbol, bigInt

//Reference data types (Non Primitive) : object, array, function

const heros = ["shaktiman", "doga", "nagraj"];
let myobj ={
    name : "Pakshal",
    age : 22,
}

const myfunction = function(){
    console.log("This is a function");
}

console.log(typeof myfunction);

//Return type of variables in JavaScript
//1) Primitive Datatypes
  //     Number => number
    //   String  => string
   //    Boolean  => boolean
     //  null  => object
       //undefined  =>  undefined
       //Symbol  =>  symbol
       //BigInt  =>  bigint

//2) Non-primitive Datatypes
  //     Arrays  =>  object
    //   Function  =>  function
      // Object  =>  object

 //**************************************memory*********************** */  
//Primitive data types are stored in stack memory
//  reference data types are stored in heap memory.   

let myYoutubename = "Pakshaltateddotcom";

let anothername = myYoutubename;
anothername = "Pakshal";

console.log(myYoutubename);
console.log(anothername);

let UserOne = {
    name : "Pakshal",
    age : 22,
}

let UserTwo = UserOne;
UserTwo.name = "Shaktiman";

console.log(UserOne.name);
console.log(UserTwo.name);