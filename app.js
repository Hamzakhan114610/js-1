// // chapter17-20pdf

// // Q:1 start

// //  var multiArray = [[], [], []];
// // console.log(multiArray);

// // Q:1 end

// // Q:2 start
// // var matrix = [
// //   [0, 1, 2, 3],
// //   [1, 0, 1, 2],
// //   [2, 1, 0, 1]
// // ];
// // console.log(matrix);

// // Q:2 end

// // Q:3 start

// // for (var i = 1; i <= 10; i++) {
// //   console.log(i);
// // }
// // Q:3 end


// // Q:4 start

// // var tableNumber = prompt("Enter a number to show its multiplication table:");
// // var tableLength = prompt("Enter length of multiplication table:");

// // tableNumber = Number(tableNumber);
// // tableLength = Number(tableLength);

// // console.log("Multiplication table of " + tableNumber);
// // console.log("Length " + tableLength);

// // for (var i = 1; i <= tableLength; i++) {
// //     console.log(tableNumber + " x " + i + " = " + (tableNumber * i));
// // }

// // Q:4 end

// // Q:5 start

// // var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

// // for (let i = 0; i < fruits.length; i++) {
// //     console.log(fruits[i]);
// // }

// // console.log(""); 

// // for (let i = 0; i < fruits.length; i++) {
// //     console.log(`Element at index ${i} is ${fruits[i]}`);
// // }

// // Q:5 end



// // Q:6 start


// // document.write("<h3>Counting:</h3>");
// // for (let i = 1; i <= 15; i++) {
// //     if (i === 15) {
// //         document.write(i);
// //     } else {
// //         document.write(i + ", "); 
// //     }
// // }


// // document.write("<h3>Reverse counting:</h3>");
// // for (let i = 10; i >= 1; i--) {
// //     if (i === 1) {
// //         document.write(i);
// //     } else {
// //         document.write(i + ", ");
// //     }
// // }

// // document.write("<h3>Even:</h3>");
// // for (let i = 0; i <= 20; i += 2) {
// //     if (i === 20) {
// //         document.write(i);
// //     } else {
// //         document.write(i + ", ");
// //     }
// // }

// // document.write("<h3>Odd:</h3>");
// // for (let i = 1; i <= 19; i += 2) {
// //     if (i === 19) {
// //         document.write(i);
// //     } else {
// //         document.write(i + ", ");
// //     }
// // }

// // document.write("<h3>Series:</h3>");
// // for (let i = 2; i <= 20; i += 2) {
// //     if (i === 20) {
// //         document.write(i + "k");
// //     } else {
// //         document.write(i + "k, ");
// //     }
// // }

// // Q:6 end

// // Q:7 start

// // var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// // var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// // var searchItem = userInput.toLowerCase();

// // var itemIndex = A.indexOf(searchItem);

// // if (itemIndex !== -1) {

// //     document.write(searchItem + " is <b>available</b> at index " + itemIndex + " in our bakery");
// // } else {

// //     document.write("We are sorry. " + searchItem + " is <b>not available</b> in our bakery");
// // }

// // Q:7 end

// // Q:8 start
// // var A = [24, 53, 78, 91, 12];

// // var largest = A[0];

// // for (var i = 1; i < A.length; i++) {

// //     if (A[i] > largest) {
// //         largest = A[i]; 
// //     }
// // }

// // document.write("Array items: " + A.join(",") + "<br>");
// // document.write("The largest number is " + largest);

// // Q:8 start

// // Q:9 start

// // let A = [24, 53, 78, 91, 12];

// // let smallest = A[0];

// // for (let i = 0; i < A.length; i++) {
// //     if (A[i] < smallest) {
// //         smallest = A[i];
// //     }
// // }

// // document.write("Array items:", A.join(",") + "<br>");
// // document.write("The smallest number is", smallest);

// // Q:9 start

// // Q:10 start

// // for (var i = 5; i <= 100; i += 5) {
// //     if (i === 100) {
// //         document.write(i);
// //     } else {
// //         document.write(i + ", ");
// //     }
// // }

// // Q:10 end

// // chapter17-20pdf

// // Q:1 start

// let studentNames1 = [];
// console.log("Empty Literal Array:", studentNames1);

// // Q:1 end

// // Q:2 start

// let studentNames2 = new Array();
// console.log("Empty Object Array:", studentNames2);

// // Q:2 end

// // Q:3 start

// let stringsArray = ["Apple", "Mango", "Banana"];
// console.log("Strings Array:", stringsArray);

// // Q:3 end

// // Q:4 start

// let numbersArray = [10, 20, 30];
// console.log("Numbers Array:", numbersArray);

// // Q:4 end

// // Q:5 start

// let booleanArray = [true, false, true];
// console.log("Boolean Array:", booleanArray);

// // Q:5 end

// // Q:6 start

// let mixedArray = ["Zaid", 25, true, null];
// console.log("Mixed Array:", mixedArray);

// // Q:6 end

// // Q:7 start

// let qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

// console.log("Qualifications:");


// console.log("1) " + qualifications[0]);
// console.log("2) " + qualifications[1]);
// console.log("3) " + qualifications[2]);
// console.log("4) " + qualifications[3]);
// console.log("5) " + qualifications[4]);
// console.log("6) " + qualifications[5]);
// console.log("7) " + qualifications[6]);
// console.log("8) " + qualifications[7]);

// // Q:7 end

// Q:8 start

// const studentNames = ["Michael", "John", "Tony"]

// const studentScores = [320, 230, 480];


// const totalMarks = 500;

// for (let i = 0; i < studentNames.length; i++) {

//     let percentage = (studentScores[i] / totalMarks) * 100;

//     console.log(`Score of ${studentNames[i]} is ${studentScores[i]}. Percentage: ${percentage}%`);
// }

// Q:8 end

// Q:9 start

// let colors = ["Red", "Green", "Blue"];
// document.write("<b>Initial Array:</b> " + colors + "<br><br>");

// let firstColor = prompt("Shuru mein kaunsa color add karna hai?");
// colors.unshift(firstColor);
// document.write("<b>After adding at start:</b> " + colors + "<br><br>");

// let lastColor = prompt("Aakhir mein kaunsa color add karna hai?");
// colors.push(lastColor);
// document.write("<b>After adding at end:</b> " + colors + "<br><br>");

// colors.unshift("Purple", "Orange");
// document.write("<b>After adding two more at start:</b> " + colors + "<br><br>");

// colors.shift();
// document.write("<b>After deleting first color:</b> " + colors + "<br><br>");


// colors.pop();
// document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

// let indexToAdd = prompt("Kis index (number) par color add karna hai?");
// let colorName = prompt("Color ka naam kya hai?");
// colors.splice(indexToAdd, 0, colorName);
// document.write("<b>After adding at specific index:</b> " + colors + "<br><br>");

// let indexToDelete = prompt("Kis index se delete karna shuru karna hai?");
// let countToDelete = prompt("Kitne colors delete karne hain?");
// colors.splice(indexToDelete, countToDelete);
// document.write("<b>Final Array:</b> " + colors + "<br><br>");

// Q:9 end

// Q:10 start

// let scores = [320, 230, 480, 120];
// document.write("Scores of Students : " + scores + "<br>");

// scores.sort(function(a, b) {
//   return a - b;
// });

// document.write("Ordered Scores of Students : " + scores);

// Q:10 end

// Q:11 start

// let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// document.write("Cities list: " + cities + "<br><br>");

// let selectedCities = cities.slice(2, 4);
// document.write("Selected cities list: " + selectedCities);

// Q:11 end

// Q:12 start

// var arr = ["This", "is", "my", "cat"];
// var result = "";

// for (var i = 0; i < arr.length; i++) {
//     // Har word ko result string mein add karein
//     result += arr[i];

//     // Agar yeh aakhri word nahi hai, toh ek space add karein
//     if (i < arr.length - 1) {
//         result += " ";
//     }
// }

// document.write("String:");
// document.write(result);

// Q:12 end

// Q:13 start

// var devices = [];
// devices.push("keyboard");
// devices.push("mouse");
// devices.push("printer");
// devices.push("monitor");

// document.write("<h3>Devices:</h3>");
// for (var i = 0; i < devices.length; i++) {
//     document.write(devices[i]);
//     if (i < devices.length - 1) {
//         document.write(", "); 
//     }
// }

// document.write("<br><br>"); 

// // 3. FIFO order mein values nikaalein aur print karein
// while (devices.length > 0) {
//     var outValue = devices.shift(); 
//     document.write("<strong>Out:</strong><br>");
//     document.write(outValue + "<br>");
// }

// Q:13 end

// Q:14  start


// var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// document.write("<label for='phones'>Choose a manufacturer: </label>");
// document.write("<select id='phones'>");

// for (var i = 0; i < manufacturers.length; i++) {
//     document.write("<option value='" + manufacturers[i] + ">" + manufacturers[i] + "</option>");
// }

// document.write("</select>");

// Q:14 end

// //  chapter9-11pdf

// Q:1 start

// var city = prompt("Enter your city name:");

// if (city.toLowerCase() === "karachi") {
//     alert("Welcome to city of lights");
// }

// Q:1 end

// Q:2 start

// let gender = prompt("Please enter your gender (male/female):").toLowerCase();

// if (gender === "male") {
//     alert("Good Morning Sir.");
// } else if (gender === "female") {
//     alert("Good Morning Ma’am.");
// } else {
//     alert("Good Morning!");
// }

// Q:2 end

// Q:3 start

// let color = prompt("Enter the color of the traffic signal:").toLowerCase();

// switch (color) {
//     case "red":
//         alert("Must Stop");
//         break;
//     case "yellow":
//         alert("Ready to move");
//         break;
//     case "green":
//         alert("Move now");
//         break;
//     default:
//         alert("Invalid color entered.");
// }

// Q:3 end

// Q:4 start

// let fuel = parseFloat(prompt("Enter remaining fuel in car (in litres):"));

// if (fuel < 0.25) {
//     alert("Please refill the fuel in your car");
// } else {
//     console.log("Fuel level is sufficient.");
// }

// Q:4 end


// Q:5 start 

// is question ma karna kya ha 

// Q:6 start


// let sub1 = parseFloat(prompt("Enter marks for Subject 1:"));
// let sub2 = parseFloat(prompt("Enter marks for Subject 2:"));
// let sub3 = parseFloat(prompt("Enter marks for Subject 3:"));
// let totalMarks = parseFloat(prompt("Enter total marks:"));


// let marksObtained = sub1 + sub2 + sub3;
// let percentage = (marksObtained / totalMarks) * 100;

// let grade = "";
// let remarks = "";


// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("<p>Total marks : " + totalMarks + "</p>");
// document.write("<p>Marks obtained : " + marksObtained + "</p>");
// document.write("<p>Percentage : " + percentage.toFixed(0) + "%</p>");
// document.write("<p>Grade : " + grade + "</p>");
// document.write("<p>Remarks : " + remarks + "</p>");

// Q:6 end

// Q:7 start

// let secretNum = 7; // Store a secret number from 1 to 10
// let guess = parseInt(prompt("Guess the secret number (1-10):"));

// if (guess === secretNum) {
//     alert("Bingo! Correct answer");
// } else if (guess + 1 === secretNum || guess - 1 === secretNum) {
//     alert("Close enough to the correct answer");
// } else {
//     alert("Try again!");
// }

// Q:7 end

// Q:8 start

// let num = parseInt(prompt("Enter a number to check divisibility by 3:"));

// if (num % 3 === 0) {
//     alert("The number is divisible by 3");
// } else {
//     alert("The number is not divisible by 3");
// }

// Q:8 end

// Q:9 start


// let inputNum = parseInt(prompt("Enter a number to check if it's even or odd:"));

// if (inputNum % 2 === 0) {
//     alert("Even number");
// } else {
//     alert("Odd number");
// }

// Q:9 end

// Q:10 start

// let temp = parseFloat(prompt("Enter the current temperature:"));

// if (temp > 40) {
//     alert("It is too hot outside.");
// } else if (temp > 30) {
//     alert("The Weather today is Normal.");
// } else if (temp > 20) {
//     alert("Today’s Weather is cool.");
// } else if (temp > 10) {
//     alert("OMG! Today’s weather is so Cool.");
// }

// Q:10 end

// Q:11 start

// let firstNum = parseFloat(prompt("Enter first number:"));
// let secondNum = parseFloat(prompt("Enter second number:"));
// let operation = prompt("Enter operation (+, -, *, /, %):");

// let result;

// if (operation === "+") {
//     result = firstNum + secondNum;
// } else if (operation === "-") {
//     result = firstNum - secondNum;
// } else if (operation === "*") {
//     result = firstNum * secondNum;
// } else if (operation === "/") {
//     result = firstNum / secondNum;
// } else if (operation === "%") {
//     result = firstNum % secondNum;
// } else {
//     alert("Invalid operation");
// }

// if (result !== undefined) {
//     alert("The result is: " + result);
// }

// Q:11 end

// // chapter12-13pdf

// // Q:1 start
// let char = prompt("Enter a character (number or string):");
// let code = char.charCodeAt(0);

// if (code >= 48 && code <= 57) {
//     alert("The input is a number.");
// } else if (code >= 65 && code <= 90) {
//     alert("The input is an uppercase letter.");
// } else if (code >= 97 && code <= 122) {
//     alert("The input is a lowercase letter.");
// } else {
//     alert("The input is a special character.");
// }

// Q:1 end

// Q:2 start

// let int1 = parseInt(prompt("Enter first integer:"));
// let int2 = parseInt(prompt("Enter second integer:"));

// if (int1 > int2) {
//     console.log("The larger number is: " + int1);
// } else if (int2 > int1) {
//     console.log("The larger number is: " + int2);
// } else {
//     console.log("The integers are equal.");
// }

// Q:2 end

// Q:3 start

// let num = parseFloat(prompt("Enter a number:"));

// if (num > 0) {
//     alert("The number is positive.");
// } else if (num < 0) {
//     alert("The number is negative.");
// } else {
//     alert("The number is zero.");
// }

// Q:3 end

// Q:4 start

// let charInput = prompt("Enter a single character:").toLowerCase();

// if (charInput === 'a' || charInput === 'e' || charInput === 'i' || charInput === 'o' || charInput === 'u') {
//     alert("True (It is a vowel)");
// } else {
//     alert("False (It is not a vowel)");
// }

// Q:4 end

// Q:5 start

// let correctPassword = "hamzakhan"; 
// let userPassword = prompt("Please enter your password:"); 

// // c. Validate
// if (!userPassword) {
//     alert("Please enter your password"); 
// } else if (userPassword === correctPassword) {
//     alert("Correct! The password you entered matches the original password");
// } else {
//     alert("Incorrect password"); 

// Q:5 end

// Q:6 start

// let totalMarks = 300;
// let marksObtained = parseFloat(prompt("Enter marks obtained in 3 subjects:"));
// let percentage = (marksObtained / totalMarks) * 100;

// let grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("Total marks: " + totalMarks + "<br>");
// document.write("Marks obtained: " + marksObtained + "<br>");
// document.write("Percentage: " + percentage + "%<br>");
// document.write("Grade: " + grade + "<br>");
// document.write("Remarks: " + remarks);

// Q:6 end

// Q:7 start

// var greeting;
// var hour = 13;
// if (hour < 18) {
//     greeting = "Good day";
// } else {
//     greeting = "Good evening";
// }

// Q:7 end

// // chapter6-9pdf

// Q:1 start

// let a = 10;

// document.write("Result:<br>");
// document.write("The value of a is: " + a + "<br>");
// document.write("...........................................<br><br>");


// document.write("The value of ++a is: " + (++a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a++ is: " + (a++) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of --a is: " + (--a) + "<br>");
// document.write("Now the value of a is: " + a + "<br><br>");

// document.write("The value of a-- is: " + (a--) + "<br>");
// document.write("Now the value of a is: " + a + "<br>");

// Q:1 end

// Q:2 start

// var a = 2;
// var b = 1;

// var result = --a - --b + ++b + b--;

// document.write("a is: " + a + "<br>");
// document.write("b is: " + b + "<br>");
// document.write("result is: " + result);

// Q:2 end

// Q:3 start

// var userName = prompt("Please enter your name:");

// alert("Hello, " + userName + "! Welcome to our website.");

// Q:3 end

// // Q:4 start

// var num = prompt("Enter a number to display its multiplication table", "5");

// // Convert input to number; if empty, use 5
// var n = num === "" || num === null ? 5 : Number(num);

// document.write("<h3>Multiplication Table of " + n + "</h3>");

// for (var i = 1; i <= 10; i++) {
//     document.write(n + " x " + i + " = " + (n * i) + "<br>");
// }

// Q:4 end

// Q:5 start

// var sub1 = prompt("Enter first subject name:");
// var sub2 = prompt("Enter second subject name:");
// var sub3 = prompt("Enter third subject name:");

// var totalMarksEach = 100;

// var marks1 = Number(prompt("Enter obtained marks for " + sub1 + ":"));
// var marks2 = Number(prompt("Enter obtained marks for " + sub2 + ":"));
// var marks3 = Number(prompt("Enter obtained marks for " + sub3 + ":"));

// var totalObtained = marks1 + marks2 + marks3;
// var grandTotal = totalMarksEach * 3;
// var totalPercentage = (totalObtained / grandTotal) * 100;

// document.write("<table border='1' style='border-collapse: collapse; text-align: center;'>");
// document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");

// document.write("<tr><td>" + sub1 + "</td><td>" + totalMarksEach + "</td><td>" + marks1 + "</td><td>" + (marks1 / totalMarksEach * 100) + "%</td></tr>");
// document.write("<tr><td>" + sub2 + "</td><td>" + totalMarksEach + "</td><td>" + marks2 + "</td><td>" + (marks2 / totalMarksEach * 100) + "%</td></tr>");
// document.write("<tr><td>" + sub3 + "</td><td>" + totalMarksEach + "</td><td>" + marks3 + "</td><td>" + (marks3 / totalMarksEach * 100) + "%</td></tr>");

// document.write("<tr><th></th><th>" + grandTotal + "</th><th>" + totalObtained + "</th><th>" + totalPercentage + "%</th></tr>");
// document.write("</table>");

// Q:5 end