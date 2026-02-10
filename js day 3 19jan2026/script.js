// reverse the array using push and pop methods( without using reverse method)?

let arr = [1, 2, 3, 4, 5];
let reversedArr = []

while(arr.length > 0) {
    reversedArr.push(arr.pop());
}
console.log(reversedArr); // Output: [5, 4, 3, 2, 1]


// reverse the array using shift and unshift methods( without using reverse method)?
let arr3 = [10, 20, 30, 40, 50];
let reversedArray = [];
while(arr3.length > 0) {
    reversedArray.unshift(arr3.shift());
}
console.log(reversedArray); // Output: [50, 40, 30, 20, 10]



// remove all the negative integers from the array ?
let arr1 = [1,-2,-3,4,5,-16,7,34,78];
let positiveNumbers = [];

while(arr1.length > 0) {
    let num = arr1.pop();
    if(num > 0) {
        positiveNumbers.push(num);
    }
}
console.log(positiveNumbers); // Output: [1, 4, 5, 7, 34, 78]


// remove all the negative integers from the array (using shift and unshift methods)?
let arr2 = [1,-2,-3,4,5,-6];
let positiveNumber = [];

while(arr2.length > 0) {
    let num = arr2.shift();
    if(num > 0) {
        positiveNumber.unshift(num);
    }
}
console.log(positiveNumber); // Output: [1, 4, 5]


// check an array in palindrome or not using (push and pop methods)?
//method 1
let arr4 = [1, 2, 3, 2, 1];
let isPalindrome = true;
let reversedArr4 = [];

while(arr4.length > 0) {
    reversedArr4.push(arr4.pop());
}

for(let i = 0; i < arr4.length; i++) {
    if(arr4[i] !== reversedArr4[i]) {
        isPalindrome = false;
        break;
    }
}
console.log(isPalindrome); // Output: true

//method 2
function checkPalindrome(){
let array5 = [1, 2, 3, 2, 1];
let reversedArray5 = [];
let original=[]
//push given array elements into original
for(let i=0;i<array5.length;i++){
    original.push(array5[i]);
}
//reverse the given array
while(array5.length>0){
    reversedArray5.push(array5.pop());
}
//check
for(let i=0;i<original.length;i++){
    if(original[i]!==reversedArray5[i]){
        return "Not a palindrome";
    }
}
    return "Is a palindrome";

}
console.log(checkPalindrome()); // Output: Is a palindrome



//task
// remove duplicates from array without using inbuilt methods?
let arrayWithDuplicates = [1, 2, 3, 2, 4, 3, 5];
let uniqueArray = [];
while(arrayWithDuplicates.length > 0) {
    let element = arrayWithDuplicates.pop();
    let isDuplicate = false;
    for(let i = 0; i < uniqueArray.length; i++) {
        if(uniqueArray[i] === element) {
            isDuplicate = true;
            break;
        }
    }
    if(!isDuplicate) {
        uniqueArray.push(element);
    }
}
console.log(uniqueArray); // Output: [5, 4, 3, 2, 1]


// remove all the zeros at the end of the array ?
let arr5 = [1, 2, 3, 0, 0];
let nonZeroArray = [];
while(arr5.length > 0) {
    let num = arr5.pop();
    if(num !== 0) {
        nonZeroArray.push(num);
    }
}
console.log(nonZeroArray); // Output: [3, 2, 1]


// undo/redo simulation using stack (push and pop methods)?