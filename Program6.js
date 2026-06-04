const prompt = require("prompt-sync")();

let weight = Number(prompt("Enter weight (kg): "));
let height = Number(prompt("Enter height (meters): "));

let bmi = weight / (height * height);

console.log("BMI:", bmi.toFixed(2));

if (bmi < 18.5) {
    console.log("Underweight");
} else if (bmi < 25) {
    console.log("Normal");
} else if (bmi < 30) {
    console.log("Overweight");
} else {
    console.log("Obese");
}