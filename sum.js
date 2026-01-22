let n = parseInt(prompt("Enter number of subjects:"));
let sum = 0;

for (let i = 1; i <= n; i++) {
    let marks = parseInt(prompt("Enter marks of subject " + i + ":"));
    sum += marks;
}

let avg = sum / n;

console.log("Total Marks =", sum);
console.log("Average =", avg);

if (avg >= 80) {
    console.log("Grade: A");
} else if (avg >= 60) {
    console.log("Grade: B");
} else if (avg >= 40) {
    console.log("Grade: C");
} else {
    console.log("Grade: Fail");
}
