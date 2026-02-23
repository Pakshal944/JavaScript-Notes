const name = "Pakshal"
const repoCount = 5

//console.log("My name is " + name + " and I have " + repoCount + " repositories on GitHub.")
console.log(`My name is ${name} and my repo count is ${repoCount}`);

const gameName = new String("Pakshal-Game")

//console.log(gameName[0]);
//console.log(gameName.__proto__);
//console.log(gameName.length);
//console.log(gameName.toUpperCase());
//console.log(gameName.charAt(2));
//console.log(gameName.indexOf("l"));

const newString = gameName.substring(0, 7)
//console.log(newString);

const anotherString = gameName.slice(-3, -1)
//console.log(anotherString);

const newStringOne = "   Hello World!   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://www.pakshal.com/pakshal@20Tated"
console.log(url.replace("@20", "-"));

console.log(gameName.split("-"));



