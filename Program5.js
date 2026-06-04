const prompt = require("prompt-sync")();

let percentage = Number(prompt("Enter percentage: "));

if (percentage >= 90) {
    console.log("Grade A");
} else if (percentage >= 75) {
    console.log("Grade B");
} else if (percentage >= 60) {
    console.log("Grade C");
} else if (percentage >= 40) {
    console.log("Grade D");
} else {
    console.log("Fail");
}