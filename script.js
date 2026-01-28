for (let roll = 1; roll <= 5; roll++) {
  console.log("Roll Number: " + roll);
}
let item = 1;

while (item <= 3) {
  console.log("Item Number: " + item);
  item++;
}
let correctPin = "1234";
let userPin;

do {
  userPin = prompt("Enter your PIN:");
} while (userPin !== correctPin);

alert("PIN correct! Access granted.");
let times = prompt("How many times do you want to print Hello?");

for (let i = 1; i <= times; i++) {
  console.log("Hello");
}