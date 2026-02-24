const firstName = "Shahid";
const lastName = "Ahmed";
let age = 21;

const greet = (name) => `Hello, ${name}!`;
console.log(greet(firstName));

const add = (a, b) => a + b;
const multiply = (a, b) => a * b;
console.log("Add:", add(5, 3));
console.log("Multiply:", multiply(4, 6));

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map((num) => num * 2);
console.log("Doubled:", doubled);

const evenNumbers = numbers.filter((num) => num % 2 === 0);
console.log("Even numbers:", evenNumbers);

const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log("Sum:", sum);

const fruits = ["Apple", "Banana", "Mango"];
const vegetables = ["Carrot", "Potato", "Onion"];
const allItems = [...fruits, ...vegetables];
console.log("Spread:", allItems);

const person = { name: "Shahid", age: 21, city: "Mumbai" };
const updatedPerson = { ...person, email: "shahid@example.com" };
console.log("Updated person:", updatedPerson);

const { name, city } = person;
console.log("Destructured:", name, city);

const [first, second, ...rest] = numbers;
console.log("First:", first);
console.log("Second:", second);
console.log("Rest:", rest);

const template = `My name is ${firstName} ${lastName} and I am ${age} years old.`;
console.log(template);

const square = (n) => n * n;
const cube = (n) => n * n * n;
console.log("Square of 5:", square(5));
console.log("Cube of 3:", cube(3));

const students = [
    { name: "Alice", marks: 85 },
    { name: "Bob", marks: 42 },
    { name: "Charlie", marks: 78 },
    { name: "David", marks: 35 },
    { name: "Eve", marks: 92 }
];

const passed = students.filter((s) => s.marks >= 40);
console.log("Passed students:", passed);

const studentNames = students.map((s) => s.name);
console.log("Names:", studentNames);

const totalMarks = students.reduce((acc, s) => acc + s.marks, 0);
const average = totalMarks / students.length;
console.log("Average marks:", average);

const highest = students.reduce((max, s) => (s.marks > max.marks ? s : max));
console.log("Topper:", highest.name, highest.marks);
