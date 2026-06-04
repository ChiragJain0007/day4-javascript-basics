const prompt = require("prompt-sync")();

let obtainedMarks = Number(prompt("Enter obtained marks: "));
let totalMarks = Number(prompt("Enter total marks: "));

let percentage = (obtainedMarks / totalMarks) * 100;

console.log("Percentage:", percentage.toFixed(2) + "%");