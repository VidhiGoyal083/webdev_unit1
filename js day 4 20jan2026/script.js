//Spread Operator
let fruit1 = ["apple","banana"];
let fruit2 = ["cherry", "mango"];

console.log([...fruit1,...fruit2])


//ternary operator
let age = 18;
let canVote = (age >= 18) ? "Yes, can vote" : "No, cannot vote";
console.log(canVote); // Output: Yes, can vote


//findout if an no is even or odd using ternary operator
let number = 152;
let result = (number % 2 == 0) ? "Even" : "Odd";
console.log(result); 

//check a year is leap year or not using ternary operator
let year = 2025;
let leapYear = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0) ? "Leap Year" : "Not a Leap Year";
console.log(leapYear); 


//first class functions
function greet(name) {
    return "Hello, " + name + "!";
}
function processUserInput(callback) {
    let name = "Alice";
    console.log(callback(name));
}
processUserInput(greet); // Output: Hello, Alice!

//function returning another function
function outerFunction() {
    return function innerFunction() {
        console.log("Inner function called!");
    }
}


let innerFunc = outerFunction();
innerFunc(); // Output: Inner function called!


//or directly calling the returned function
function sample(){
    console.log("Sample function called!");
    return function demo() {
        console.log("Returned function called!");
    }
}

sample()(); 
// Output: 
// Sample function called!
// Returned function called!


