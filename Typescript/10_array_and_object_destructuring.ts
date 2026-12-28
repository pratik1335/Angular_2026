// Array destructuring:

// Without destructuring : multiple lines of code
let userInfo = ["John", 30, "New York"]
let userName = userInfo[0] // John
let userAge = userInfo[1] // 30
let userCity = userInfo[2] // New York

// With array destructuring : single line
let [personName, age, city] = ["John", 30, "New York"];
console.log(personName, age, city);

// Skipping elements
let [firstName, , userLocation] = ["Alice", 24, "London"]
console.log(firstName, userLocation);

// using rest operator
let [first, ...rest] = ["apple", "banana", "orange", "mango"]
console.log(first); // apple
console.log(rest);  // ["banana", "orange", "mango"]


//----------------------------------------------------------------------

// Operator destructuring:

// without destructuring

let product = {title: "Laptop", price: 999, inStock: true};
let productTitle = product.title;
let productPrice = product.price;
let productStock = product.inStock;
console.log(productTitle, productPrice, productStock);

// with destructuring

// IMPORTANT: make sure that the variable names and object's properties names are same
let {title, price, inStock} = {title: "Laptop", price: 999, inStock: true};
console.log(title, price, inStock);


// Renaming variables
let {title: productName, price: cost} = product;
console.log(productName, cost);


// Function returning object
function getUserData(){
    return {id: 1, username: "John doe", email: "john@example.com"};
}

let {id, username, email} = getUserData();
console.log(id, username, email);


// Destructuring in function parameters
/*
Instead of passing an entire object to a function and then accessing its properties inside the function body, 
you can destructure the object right in the parameter list itself.

What happens here is the function automatically extracts only the properties it needs from the object you pass to it.

This makes it crystal clear to anyone reading your code exactly what properties the function actually uses and depends on.
*/
function greetUser({name, age} : {name:string, age:number}){
    console.log(`Hello ${name}, you are ${age} years old`);
}
greetUser({name: "Bob", age: 35});

/*
There are two things happening here:

First: Object destructuring
{ name, age } -> We are extracting name and age properties directly from an object.

Second: Type annotation
: { name: string, age: number } ->
 We are telling TypeScript that the function expects an object with:
- name property of type string.
- age property of type number.

2. Understanding the function call
greetUser({ name: "Bob", age: 35 });

We are passing an object as an argument.

TypeScript checks whether the object matches the expected structure.

Property	Passed value	Expected type
name	     """Bob"""	      string
age         	35         	  number

Both match, so the function executes successfully.

3. How would we write this without destructuring?
The same function can be written like this:

function greetUser(user: { name: string, age: number }) {
    console.log(`Hello ${user.name}, you are ${user.age} years old`);
}

greetUser({ name: "Bob", age: 35 });

4. A cleaner approach using an interface
In real-world TypeScript projects, especially Angular, you will frequently see this approach.

interface User {
    name: string;
    age: number;
}

function greetUser({ name, age }: User) {
    console.log(`Hello ${name}, you are ${age} years old`);
}

greetUser({ name: "Bob", age: 35 });
*/


// Default values
let {category, discount = 0} = { category: "Electronics" };
console.log(category, discount);


// Nested destructuring
let user = {
    name: "Sarah",
    address: {
        street: "123 main st",
        city: "Boston"
    }
};

let {name: userName2, address: {street, city: userCity2}} = user;
console.log(userName2, street, userCity2);


/*
Notes:

there is one important thing that you need to remember about destructuring.

When you destructure, you are creating new variables that contain copies of the values.

For primitive types like numbers, strings, and booleans. This is straightforward. You get a complete copy.

But for objects and arrays, which are reference types, you are getting a reference to the same object, not a deep copy.

So if you modify a destructured object or array, the original also changes because they are pointing to the same thing in memory.
*/

/*
Summary:

First, it makes your code much more readable by reducing all that repetition.

Second, it is safer because you explicitly declare what values you are extracting from your data.

Third, it works perfectly with Typescript's type system, giving you better type safety and autocomplete.

And finally, it makes working with complex data structures much more manageable and less error prone.
*/