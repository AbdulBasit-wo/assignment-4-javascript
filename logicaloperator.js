//question 1
alert("welcome");
//question 2
let myName = "Abdul Basit ";
console.log(myName);
//question 3
let num1 = 10;
let num2 = 5;
let sumResult = num1 + num2;
console.log(sumResult);
//question 4
let userName = "Abdul Basit";
let version2_0 = 2.0;
const MAX_SPEED = 100;
let _privateData = null;
let $button = document.getElementById('submit');
console.log(`Legal variable examples: ${userName}, ${version2_0}, ${MAX_SPEED}, ${_privateData}, ${$button}`);
//question 5
console.log("--- Q5: Familiar Math Operators ---");

let numberX = 15;
let numberY = 5;

let sum = numberX + numberY;
let difference = numberX - numberY;
let product = numberX * numberY;
let quotient = numberX / numberY;

console.log(`Numbers used: ${numberX} and ${numberY}`);
console.log(`Addition (X + Y): ${sum}`);      
console.log(`Subtraction (X - Y): ${difference}`);
console.log(`Multiplication (X * Y): ${product}`); 
console.log(`Division (X / Y): ${quotient}`);    


console.log("\n--- Q6a: Modulus Operator (%) ---");

let checkNumber = 27;
let remainder = checkNumber % 2;

if (remainder === 0) {
    console.log(`${checkNumber} is Even.`);
} else {
    console.log(`${checkNumber} is Odd.`);
}

console.log("\n--- Q6b: Increment (++) and Decrement (--) ---");

let num = 10;

console.log(`1. Post-Increment (num++): ${num++}`);
console.log(`   Value after operation: ${num}`);     

console.log(`2. Pre-Increment (++num): ${++num}`); 
console.log(`   Value after operation: ${num}`);   

console.log(`3. Post-Decrement (num--): ${num--}`);
console.log(`   Value after operation: ${num}`);  

console.log(`4. Pre-Decrement (--num): ${--num}`);  
console.log(`   Value after operation: ${num}`);    


console.log("\n--- Q7: String Concatenation ---");

let firstName = "Ada";
let lastName = "Lovelace";
let fullName = firstName + " " + lastName;

let welcomeMessage = "Hello, " + fullName + "! Welcome to the program.";

console.log(welcomeMessage);
console.log("\n--- Q8: User Input (Prompt) ---");
console.log("The prompt example is commented out. Please uncomment and run in a browser to test Q8.");
console.log("\n--- Q9: Basic if Statement ---");

let testNumber = 12;

if (testNumber > 10) {
    console.log(`The number ${testNumber} is greater than 10.`);
} 
console.log("\n--- Q10: Equality Operators (== vs ===) ---");

let numberFive = 5;
let stringFive = "5";
let looseCheck = (numberFive == stringFive);
let strictCheck = (numberFive === stringFive);
console.log(`5 == "5" (Loose Equality): ${looseCheck}`);  
console.log(`5 === "5" (Strict Equality): ${strictCheck}`);
console.log("\n--- Q11: if...else if (Grading) ---");

function calculateGrade(marks) {

    marks = Number(marks);

    if (marks >= 80 && marks <= 100) {
        console.log(`Marks: ${marks} - A Grade`);
    } else if (marks >= 60 && marks <= 79) {
        console.log(`Marks: ${marks} - B Grade`);
    } else if (marks >= 40 && marks <= 59) {
        console.log(`Marks: ${marks} - C Grade`);
    } else if (marks < 40 && marks >= 0) {
        console.log(`Marks: ${marks} - Fail`);
    } else {
        console.log(`Marks: ${marks} - Invalid Input (Marks should be between 0 and 100).`);
    }
}
console.log("Testing with a fixed mark (75):");
calculateGrade(75);
console.log("Testing with a fixed mark (30):");
calculateGrade(30);


console.log("The prompt example for Q11 is commented out. Please uncomment and run in a browser to test.");