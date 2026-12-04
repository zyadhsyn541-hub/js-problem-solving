// ==========================================
// 1. Personalized Greeting
// ==========================================

// var userName = window.prompt("Enter your name:");
// var userAge = Number(window.prompt("Enter your age:"));
// var birthYear = 2026 - userAge;

// console.log("Hello " + userName + "! You are " + userAge + " years old and you were born around " + birthYear);


// ==========================================
// 2. Currency Converter
// ==========================================

// var egp = Number(prompt("Enter amount in EGP:"));
// var usd = (egp / 47.22).toFixed(2);
// var eur = (egp / 54.35).toFixed(2);
// var gbp = (egp / 61.95).toFixed(2);

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");



// ==========================================
// 3. Even or Odd Checker
// ==========================================

// var num = Number(prompt("Enter a number:"));

// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }

//  4 time get //

// var hour = 14;

// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// }



// 5 Average Score Calculato

// var score1 = Number(prompt("Enter score 1:"));
// var score2 = Number(prompt("Enter score 2:"));
// var score3 = Number(prompt("Enter score 3:"));

// var avg = (score1 + score2 + score3) / 3;
// var ii = "Fail";

// if (avg >= 50) {
//    ii= "Pass";
// }

// console.log("Average: " + avg.toFixed(2) + ", Status: " + ii);



// ****************
// // 6. Simple Calculator
// ******************

// var num1 = Number( window.prompt("Enter first number:"));
// var num2 = Number(window.prompt("Enter second number:"));
// var operator = window.prompt("Enter operator (+, -, *, /):");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     break;
//   case "-":
//     result = num1 - num2;
//     break;
//   case "*":
//     result = num1 * num2;
//     break;
//   case "/":
//     result = num1 / num2;
//     break;
//   default:
//     result = "Invalid operator";
// }

// console.log(num1 + " " + operator + " " + num2 + " = " + result);


// ***********************
//  7. Multiplication Table
// *************************
// var num = Number(window.prompt("Enter a number:"));
// var output = "";

// for (var i = 1; i <= 10; i++) {
//   output += num + " x " + i + " = " + (num * i);
//   if (i < 10) {
//     output += "\n";
//   }
// }

// console.log(output);
// *********************
// 8. Even Numbers Printer
// *******************

// var result = "";

// for (var i = 2; i <= 10; i += 2) {
//   result += i;
// }

// console.log(result);

// **********************
// 9. Factorial Calculator
// **************
// var factorial = 1;

// for (var i = 5; i >= 1; i--) {
//   factorial *= i;
// }

// console.log(factorial);

// *************************
// 10. Smallest Integer Finder
// ***********************
// var n = 1;

// while (n * n <= 50) {
//   n++;
// }


// ************************
// 11. Value Swapper
// ***********************************
// var num1 = Number(prompt("Enter num1:"));
// var num2 = Number(prompt("Enter num2:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);



// *****************************************************
// 12. Movie Access Checker
// ****************************************************************************
// var age = Number(prompt("Enter your age:"));
// var ticketInput = prompt("Do you have a ticket? (yes/no):");
// var hasTicket = (ticketInput === "yes");

// var canEnter = false;
// if (age >= 18 || hasTicket) {
//   canEnter = true;
// }

// console.log("Access granted: " + canEnter);
// *********************************************
// 13. Largest Number Finder
// *********************************************
// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));
// var largest;

// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }

// console.log("Largest number is: " + largest);

// ******************************
// 14. Salary Calculator
// *********************************

// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regular = 0;
// var overtime = 0;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * (rate * 1.5);
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }

// var total = regular + overtime;
// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


// ****************************************

// 15. BMI Calculator
// ***************************************
// var weight = Number(prompt("Enter weight (kg):"));
// var height = Number(prompt("Enter height (m):"));
// var bmi = weight / (height * height);
// var category = "";

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi <= 24.9) {
//   category = "Normal weight";
// } else if (bmi <= 29.9) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);

// ***************************************************************************************
// 16. Shopping Cart Total
// ************************************************
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;
// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);

// ********************************************************************
// 17. ATM Simulator
// *****************************************************************************
// var operation = prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):");
// var currentBalance = 500;
// var amount = 0;

// switch (operation) {
//   case "1":
//     console.log("Your balance is: $" + currentBalance);
//     break;
//   case "2":
//     amount = Number(prompt("Enter amount to withdraw:"));
//     currentBalance -= amount;
//     console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//     break;
//   case "3":
//     amount = Number(prompt("Enter amount to deposit:"));
//     currentBalance += amount;
//     console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//     break;
//   default:
//     console.log("Invalid operation");
// }
// *******************************************************
// 18. FizzBuzz
// **********************************
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }
// *************************************
// 19. Star Pattern Printer
// ***************************

// ******************************




// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//   var line = "";
//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }
//   console.log(line);
// }



// ***************************************************** */55864444444
// 20. Sum of Digits
// *************---------------/////////////--------------



// var num = prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);