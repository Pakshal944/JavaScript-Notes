const accountId = 144432;
let accountEmail = "tellpakshal@gmail.com";
var accountPassword = "12345";
accountCity = "Bangalore";
let accountState;

//accountId = 2
accountEmail = "newemail@example.com";
accountPassword = "newpassword";
accountCity = "Mumbai";

console.log(accountId);

/*
prefer not to use var
because of issues in block scope and functional scope
*/

console.table([
  accountId,
  accountEmail,
  accountPassword,
  accountCity,
  accountState,
]);
