// Arrow function
const greet = (name) => `Hello, ${name}!`;

// Template literals
const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 30,
};

// Destructuring
const { firstName, lastName } = person;
console.log(`${greet(firstName)} Your last name is ${lastName}.`);

// Spread and Rest operators
const numbers = [1, 2, 3, 4, 5];
const [first, ...rest] = numbers;
console.log(`First number: ${first}, Rest: ${rest}`);

// Default parameters
const multiply = (a, b = 1) => a * b;
console.log(`Multiply with default parameter: ${multiply(5)}`);

// Classes
class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    console.log(`${this.name} makes a noise.`);
  }
}

class Dog extends Animal {
  speak() {
    console.log(`${this.name} barks.`);
  }
}

const dog = new Dog('Buddy');
dog.speak();

// Modules (example usage in two files)
// file: math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// file: app.js
import { add, subtract } from './math.js';
console.log(`Addition: ${add(5, 3)}, Subtraction: ${subtract(5, 3)}`);
