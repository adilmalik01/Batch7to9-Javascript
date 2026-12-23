// Q1. Student Introduction: Write a JavaScript program that stores a student's name, age, 
// and class in variables and displays all three details using console.log().


console.log("\t\t\t\tQ1. Student Introduction:");
let studentName = "Alice";
let studentAge = 20;
let studentClass = "Computer Science";

console.log("Student Name: " + studentName);
console.log("Student Age: " + studentAge);
console.log("Student Class: " + studentClass);


// Q2. Data Types: Create one variable each for String, Number, Boolean, and Null.
//  Assign suitable values and display them in the console.

console.log("\t\t\t\tQ2. Data Types:");
let str = "Hello, World!";
let num = 42;
let bool = true;
let nul = null;

console.log("String: " + str);
console.log("Number: " + num);
console.log("Boolean: " + bool);
console.log("Null: " + nul);





// Q3. Variables: Create three variables using var, let, and const.
// Update the var and let values, then display all three values using console.log().

console.log("\t\t\t\tQ3. Variables:");
var varVariable = "I am a var variable";
let letVariable = "I am a let variable";
const constVariable = "I am a const variable";

varVariable = "I have updated the var variable";
letVariable = "I have updated the let variable";


console.log("Var Variable: " + varVariable);
console.log("Let Variable: " + letVariable);
console.log("Const Variable: " + constVariable);


// Q4. Arithmetic Operators: Store two numbers in variables.
//  Calculate and display their addition, subtraction, multiplication, and division.


console.log("\t\t\t\tQ4. Arithmetic Operators:");
let num1 = 10;
let num2 = 5;


let addition = num1 + num2;
let subtraction = num1 - num2;
let multiplication = num1 * num2;
let division = num1 / num2;

console.log(addition);
console.log(subtraction);
console.log(multiplication);
console.log(division);



// Q5. Assignment Operators: Create a variable with an initial value of 10.
//  Update it using +=, -=, *=, and /=. Display the value after each operation.


console.log("\t\t\t\tQ5. Assignment Operators:");

let value = 10;

value += 5;
console.log("After += 5: " + value);

// value -= 3;
// console.log("After -= 3: " + value);

// value *= 2;
// console.log("After *= 2: " + value);

// value /= 4;
// console.log("After /= 4: " + value);








// Q6. Comparison Operators: Create two number variables.
//  Use ==, ===, >, <, >=, and <= to compare them. Display each result in the console.


console.log("\t\t\t\tQ6. Comparison Operators:")

let num_1 = 10;
let num_2 = 10;


console.log(num_1 >= num_2);
console.log(5 === "5");








// Q7. Logical Operators: Create three Boolean variables named isStudent, hasIDCard, and isPresent.
//  Use &&, ||, and ! to create and display logical conditions.
console.log("\t\t\t\tQ7. Logical Operators:");

let isStudent = true;
let hasIDCard = false;
let isPresent = true;

console.log("isStudent && hasIDCard: " + (isStudent && hasIDCard));
console.log("isStudent || hasIDCard: " + (isStudent || hasIDCard));
console.log("!isStudent: " + !isStudent);


// Q8. Login System: Use prompt() to ask the user for an email and password.
//  Compare them with saved email and password values using the && operator. Display the result in the console.

console.log("\t\t\t\tQ8. Login System:");


let email_Input =  prompt("Enter your email to login")
let password_Input =  prompt("Enter your password to login")


console.log(email_Input);
console.log(password_Input);

let database_email = "adil@gmail.com"
let database_password = "123456"

console.log(database_email == email_Input && database_password === password_Input);




// Q9. Alert & Console: Use prompt() to ask the user for their name.
//  Display the entered name using both alert() and console.log().


console.log("\t\t\t\tQ9. Alert & Console:");    

let userName = prompt("Enter your name:");
alert("Hello, " + userName + "!");
console.log("User Name: " + userName);




// Q10. Online Registration: Use prompt() to collect a user's name and age. 
// Store both values in variables and display the registration details in the console.

console.log("\t\t\t\tQ10.Online Registration:");    


let regName = prompt("Enter your name for registration:");
let regAge = prompt("Enter your age for registration:");


console.log("Registration Details:");
console.log("Name: " + regName);
console.log("Age: " + regAge);


