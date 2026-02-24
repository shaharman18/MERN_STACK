var num1 = prompt("Enter first number:");
var num2 = prompt("Enter second number:");
var operator = prompt("Enter operator (+, -, *, /):");

num1 = parseFloat(num1);
num2 = parseFloat(num2);

var result;

if (operator === "+") {
    result = num1 + num2;
} else if (operator === "-") {
    result = num1 - num2;
} else if (operator === "*") {
    result = num1 * num2;
} else if (operator === "/") {
    if (num2 === 0) {
        result = "Cannot divide by zero";
    } else {
        result = num1 / num2;
    }
} else {
    result = "Invalid operator";
}

alert("Result: " + result);
