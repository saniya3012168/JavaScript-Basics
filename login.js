let correctUsername = "admin";
let correctPassword = "12345";

let username = prompt("Enter username:");
let password = prompt("Enter password:");

if (username === correctUsername && password === correctPassword) {
    console.log("Login Successful !!");
} else {
    console.log("Invalid Username or Password !!");
}
