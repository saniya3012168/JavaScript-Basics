let randomNumber = Math.floor(Math.random() * 100) + 1;
let guess = 0;
let attempts = 0;

console.log("🎯 Welcome to Number Guessing Game!");
console.log("Guess a number between 1 and 100");

while (guess !== randomNumber) {
    guess = parseInt(prompt("Enter your guess:"));
    attempts++;

    if (guess > randomNumber) {
        console.log("Too High! Try again.");
    } else if (guess < randomNumber) {
        console.log("Too Low! Try again.");
    } else {
        console.log("🎉 Correct! You guessed the number.");
        console.log("Total attempts:", attempts);
    }
}
