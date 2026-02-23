function sayMyName(){
    console.log("P");
    console.log("A");
    console.log("K");
    console.log("S");
    console.log("H");
    console.log("A");
    console.log("L");
}
//sayMyName()

//function addTwoNumbers(number1, number2){
  //  console.log(number1 + number2);
    //}
//addTwoNumbers(3, 4);

function addTwoNumbers(number1, number2){
    //let result = number1 + number2;
   // return result;
    return number1 + number2;
}
const result= addTwoNumbers(3, 4);
//console.log("Result:", result);

function loginUserMessage(username){
    if(username === undefined){
        //console.log("Please enter a username");
        return;
    }
        
    return `${username} just loggedin`
}
//console.log(loginUserMessage());

function calculateCartPrice(...num1){
    return num1
 
}
//console.log(calculateCartPrice(200, 400, 500, 700));

const User = {
    username:"PaksHal",
    price:4000,
}

function handleObject(anyobject){
    console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
    
}
//handleObject(User);

handleObject({
    username:"PaksHal",
    price:40000,
})

const myNewArray = [200, 400, 700, 900];
function returnSecondValue(getArray){
    return getArray[1];
}
console.log(returnSecondValue(myNewArray));


