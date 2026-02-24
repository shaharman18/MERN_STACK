var name = "Shahid";
var age = 21;
var isStudent = true;

if (age >= 18) {
    console.log(name + " is eligible to vote.");
} else {
    console.log(name + " is not eligible to vote.");
}

for (var i = 1; i <= 10; i++) {
    console.log(i + " x 5 = " + (i * 5));
}

var day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    default:
        console.log("Weekend");
}

function greet(personName) {
    return "Hello, " + personName + "! Welcome to JavaScript.";
}

console.log(greet("Shahid"));

function factorial(n) {
    if (n === 0 || n === 1) return 1;
    var result = 1;
    for (var i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

console.log("Factorial of 5:", factorial(5));

function isPrime(num) {
    if (num <= 1) return false;
    for (var i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

for (var i = 1; i <= 20; i++) {
    if (isPrime(i)) {
        console.log(i + " is prime");
    }
}

var fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];
console.log("Fruits:", fruits);
console.log("Length:", fruits.length);
fruits.push("Pineapple");
console.log("After push:", fruits);
fruits.pop();
console.log("After pop:", fruits);

var count = 0;
while (count < 5) {
    console.log("While loop count:", count);
    count++;
}

var sum = 0;
for (var i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Sum of 1 to 100:", sum);
