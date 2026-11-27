// Chapters 6-9
var a = 10;
document.write("Result:<br>");
document.write("The value of a is: " + a + "<br><br>");
document.write("The value of ++a is: " + ++a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + a++ + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + --a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + a-- + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

var a = 2,
  b = 1;
var result = --a - --b + ++b + b--;
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");

var userName = prompt("Enter your name:");
alert("Hello, " + userName + "! Welcome.");

var tableInput = prompt("Enter a number for multiplication table:", "5");
var tableNumber = Number(tableInput) || 5;
document.write("<h3>Table of " + tableNumber + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNumber + " x " + i + " = " + tableNumber * i + "<br>");
}
document.write("<br>");

var sub1 = prompt("Enter first subject name:");
var sub2 = prompt("Enter second subject name:");
var sub3 = prompt("Enter third subject name:");
var eachTotal = 100;
var marks1 = Number(prompt("Enter obtained marks for " + sub1 + ":"));
var marks2 = Number(prompt("Enter obtained marks for " + sub2 + ":"));
var marks3 = Number(prompt("Enter obtained marks for " + sub3 + ":"));
var totalMarksAll = eachTotal * 3;
var totalObtainedAll = marks1 + marks2 + marks3;
var overallPercentage = (totalObtainedAll / totalMarksAll) * 100;

document.write("<table border='1' cellpadding='6' cellspacing='0'>");
document.write(
  "<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>",
);
document.write(
  "<tr><td>" +
    sub1 +
    "</td><td>" +
    eachTotal +
    "</td><td>" +
    marks1 +
    "</td><td>" +
    (marks1 / eachTotal) * 100 +
    "%</td></tr>",
);
document.write(
  "<tr><td>" +
    sub2 +
    "</td><td>" +
    eachTotal +
    "</td><td>" +
    marks2 +
    "</td><td>" +
    (marks2 / eachTotal) * 100 +
    "%</td></tr>",
);
document.write(
  "<tr><td>" +
    sub3 +
    "</td><td>" +
    eachTotal +
    "</td><td>" +
    marks3 +
    "</td><td>" +
    (marks3 / eachTotal) * 100 +
    "%</td></tr>",
);
document.write(
  "<tr><th></th><th>" +
    totalMarksAll +
    "</th><th>" +
    totalObtainedAll +
    "</th><th>" +
    overallPercentage +
    "%</th></tr>",
);
document.write("</table><br>");

// Chapters 9-11
var city = prompt("Enter city name:");
if (city && city.toLowerCase() === "karachi") {
  alert("Welcome to city of lights");
}

var gender = prompt("Enter your gender (male/female):");
if (gender && gender.toLowerCase() === "male") {
  alert("Good Morning Sir.");
} else if (gender && gender.toLowerCase() === "female") {
  alert("Good Morning Ma'am.");
}

var signalColor = prompt("Enter traffic signal color (Red, Yellow, Green):");
if (signalColor && signalColor.toLowerCase() === "red") {
  alert("Must Stop");
} else if (signalColor && signalColor.toLowerCase() === "yellow") {
  alert("Ready to move");
} else if (signalColor && signalColor.toLowerCase() === "green") {
  alert("Move now");
}

var remainingFuel = Number(prompt("Enter remaining fuel in car (in litres):"));
if (remainingFuel < 0.25) {
  alert("Please refill the fuel in your car");
}

var a = 4;
if (++a === 5) {
  alert("given condition for variable a is true");
}

var b = 82;
if (b++ === 83) {
  alert("given condition for variable b is true");
}

var c = 12;
if (c++ === 13) {
  alert("condition 1 is true");
}
if (c === 13) {
  alert("condition 2 is true");
}
if (++c < 14) {
  alert("condition 3 is true");
}
if (c === 14) {
  alert("condition 4 is true");
}

var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost) {
  alert("The cost equals");
}

if (true) {
  alert("True");
}
if (false) {
  alert("False");
}

if ("car" < "cat") {
  alert("car is smaller than cat");
}

var m1 = Number(prompt("Enter marks for subject 1:"));
var m2 = Number(prompt("Enter marks for subject 2:"));
var m3 = Number(prompt("Enter marks for subject 3:"));
var tMarks = Number(prompt("Enter total marks:"));
var obtained = m1 + m2 + m3;
var perc = (obtained / tMarks) * 100;
var grade, remarks;

if (perc >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (perc >= 70) {
  grade = "A";
  remarks = "Good";
} else if (perc >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total marks: " + tMarks + "<br>");
document.write("Marks obtained: " + obtained + "<br>");
document.write("Percentage: " + perc + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks + "<br><br>");

var secretNumber = 7;
var guess = Number(prompt("Guess the secret number (1 to 10):"));
if (guess === secretNumber) {
  alert("Bingo! Correct answer");
} else if (guess + 1 === secretNumber) {
  alert("Close enough to the correct answer");
}

var divNum = Number(prompt("Enter a number to check divisibility by 3:"));
if (divNum % 3 === 0) {
  alert(divNum + " is divisible by 3");
}

var evenOddNum = Number(prompt("Enter a number to check even or odd:"));
if (evenOddNum % 2 === 0) {
  alert(evenOddNum + " is an even number");
} else {
  alert(evenOddNum + " is an odd number");
}

var temp = Number(prompt("Enter temperature:"));
if (temp > 40) {
  alert("It is too hot outside.");
} else if (temp > 30) {
  alert("The Weather today is Normal.");
} else if (temp > 20) {
  alert("Today's Weather is cool.");
} else if (temp > 10) {
  alert("OMG! Today's weather is so Cool.");
}

var firstNum = Number(prompt("Enter first number:"));
var secondNum = Number(prompt("Enter second number:"));
var operation = prompt("Enter operation (+, -, *, /, %):");
var calcOutput;

if (operation === "+") {
  calcOutput = firstNum + secondNum;
} else if (operation === "-") {
  calcOutput = firstNum - secondNum;
} else if (operation === "*") {
  calcOutput = firstNum * secondNum;
} else if (operation === "/") {
  calcOutput = firstNum / secondNum;
} else if (operation === "%") {
  calcOutput = firstNum % secondNum;
}

alert("Result: " + calcOutput);
