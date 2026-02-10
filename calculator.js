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
// Function added for Phase 3 Stacking
function divideNumbers(a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a / b;
}
console.log("Division Result: ", divideNumbers(20, 5));
// Function added for Phase 3 - Part 2
function power(base, exponent) {
    return Math.pow(base, exponent);
}
console.log("Power Result: ", power(2, 3));