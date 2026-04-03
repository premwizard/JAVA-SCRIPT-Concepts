// Function declaration
function greet(name) {
  return "Hello, " + name + "!";
}

// Object creation using constructor function
function Person(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

// Adding methods to a prototype
Person.prototype.getFullName = function () {
  return this.firstName + " " + this.lastName;
};

// Using the constructor
var john = new Person("John", "Doe");
console.log(john.getFullName()); // Output: John Doe

// Arrays and looping
var numbers = [1, 2, 3, 4, 5];
for (var i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}

// Basic conditional
var x = 10;
if (x > 5) {
  console.log("x is greater than 5");
} else {
  console.log("x is 5 or less");
}
