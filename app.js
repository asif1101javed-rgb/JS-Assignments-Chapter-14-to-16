// Task 1

var studentNames = [];

// Task 2
var studentNamesObj = new Array();

// Task 3
var stringsArray = ["Apple", "Banana", "Mango", "Orange"];

// Task 4
var numbersArray = [10, 20, 30, 40, 50];

// Task 5
var booleanArray = [true, false, true, false];

// Task 6
var mixedArray = ["Asif", 18, true, "Karachi"];

// Task 7
// var qualifications = [
//     "SSC",
//     "HSC",
//     "BCS",
//     "BS",
//     "BCOM",
//     "MS",
//     "M. Phil.",
//     "PhD"
// ];

// document.write("<h1>Qualifications :</h1>");

// document.write("<h2>1) " + qualifications[0] + "<br>");
// document.write("2) " + qualifications[1] + "<br>");
// document.write("3) " + qualifications[2] + "<br>");
// document.write("4) " + qualifications[3] + "<br>");
// document.write("5) " + qualifications[4] + "<br>");
// document.write("6) " + qualifications[5] + "<br>");
// document.write("7) " + qualifications[6] + "<br>");
// document.write("8) " + qualifications[7] + "<br></h2>");

// Task 8

// var students = ["Michael", "John", "Tony"];
// var scores = [420, 380, 450];
// var totalMarks = 500;

// document.write("Score of " + students[0] + " is " + scores[0] + 
// " . Percentage : " + (scores[0] / totalMarks) * 100 + "%<br>");

// document.write("Score of " + students[1] + " is " + scores[1] + 
// " . Percentage : " + (scores[1] / totalMarks) * 100 + "%<br>");

// document.write("Score of " + students[2] + " is " + scores[2] + 
// " . Percentage : " + (scores[2] / totalMarks) * 100 + "%<br>");


// Task 9

var colors = ["Red", "Green", "Blue"];

document.write("<b>Initial Colors:</b> " + colors + "<br><br>");

var colorStart = prompt("Enter a color to add at the beginning:");
colors.unshift(colorStart);

document.write("<b>After adding color to beginning:</b> " + colors + "<br><br>");

var colorEnd = prompt("Enter a color to add at the end:");
colors.push(colorEnd);

document.write("<b>After adding color to end:</b> " + colors + "<br><br>");

colors.unshift("Pink", "Yellow");

document.write("<b>After adding two more colors to beginning:</b> " + colors + "<br><br>");

colors.shift();

document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

colors.pop();

document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

var addIndex = prompt("At which index do you want to add a color?");
var addColor = prompt("Enter the color name:");

colors.splice(addIndex, 0, addColor);

document.write("<b>After adding color at desired index:</b> " + colors + "<br><br>");

var deleteIndex = prompt("At which index do you want to delete color(s)?");
var deleteCount = prompt("How many colors do you want to delete?");

colors.splice(deleteIndex, deleteCount);

document.write("<b>After deleting color(s):</b> " + colors + "<br><br>");