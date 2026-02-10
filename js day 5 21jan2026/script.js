// includes(substring)
let str = "javascript is amazing";
console.log(str.includes("is")); // true
console.log(str.includes("Java")); // false

// substring(startIndex, endIndex)
let sub = str.substring(0, 10);
let subs = str.substring(-3, 18);
console.log(sub); // "javascript"
console.log(subs); // "javascript is amaz"

//split(separator)
let words = str.split(" ");// split the string into an array of words . {separator is space here}
console.log(words); // ["javascript", "is", "amazing"]

console.log(str.length); // 21


// question :- Find the occurrence of "r" in the string "tu meri me tera me tera tu meri" using split method?
let phrase = "tu meri me tera me tera tu meri";
let parts = phrase.split("r");
let occurrence = parts.length - 1;
console.log(occurrence); // 4
// Explanation: When we split the string by "r", it creates an array of parts. The number of occurrences of "r" is one less than the number of parts.

