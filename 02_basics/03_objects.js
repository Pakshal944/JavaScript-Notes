//Literal


const mySym = Symbol('mySymbol');

const JsUser = {
    name: 'John',
    age: 30,
    [mySym] : "mySymbolValue",
    email : "John@google.com",
    location : "USA",
    isLoggedIn : false,
    lastLoginDays : ['Monday', 'Friday']
}

//console.log(JsUser["email"]);
//console.log(JsUser[mySym]);

JsUser.email = "john@newdomain.com";
//Object.freeze(JsUser);
JsUser.email = "john@oldomain.com"; // This line will not update the email because the object is frozen.
//console.log(JsUser); 

JsUser.greeting = function() {
    console.log("Hello JS user");
}
JsUser.greetingTwo = function() {
    console.log(`Hello JS user, ${this.name}`);
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

