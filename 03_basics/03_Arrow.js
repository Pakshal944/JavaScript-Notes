 const user = {
    username: "Pakshal",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);
        console.log(this);
        
    }
 }

 //user.welcomeMess age()
 //user.username = "Shivaji"
 //user.welcomeMessage()

 //console.log(this);

 //const chai = function(){
   // let username = "Pakshal";
    //console.log(this.username);
 //}

 //chai()
 
 const chai = ()=>{
    let username = "Pakshal";
    console.log(this.username);
 }

// chai()

//const addTwo = (num1,num2) => {
  //  return num1 + num2;
//}

const addTwo = (num1,num2) => num1 + num2; // this is called implicit return
console.log(addTwo(3,4));

 