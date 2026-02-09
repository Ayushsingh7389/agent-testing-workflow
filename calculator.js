// Basic Calculator for Agent Testing
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

console.log("Sum: ", add(10, 5));
console.log("Difference: ", subtract(10, 5));
// Clean code after AI feedback
function multiplyNumbers(firstNumber, secondNumber) {
    if (typeof firstNumber !== 'number' || typeof secondNumber !== 'number') {
        return "Please provide valid numbers";
    }
    return firstNumber * secondNumber;
}