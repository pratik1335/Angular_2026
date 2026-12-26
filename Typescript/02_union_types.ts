// union types

let response1: number = 200; // can't store "success"
console.log(response1);
let response2: string = "success" // can't store 200
console.log(response2);

// solution: union types - if you need to store different types of values in the same variable
let response: number | string;
response = "success"
console.log(response);

response = 200
console.log(response);

// response = true; // error

// --------------------------------------------------------------------------------------

// common use case: nullabel values
let userInput: string | null; // a user input can be empty as well
userInput = "John"
console.log(userInput);

userInput = null  // user input can be null when the input field is clear, ver common in form handling
console.log(userInput);

