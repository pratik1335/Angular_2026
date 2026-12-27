// Problem: Function with fixed parameters
/*
Suppose I am building a shopping cart and I want to calculate the total of all items.
If I know the user will always buy exactly two items. I can create a function with two parameters.

But that's not how real shopping works, right? Sometimes the user buys three items, sometimes ten items.
We just don't know.
*/

function addTwoNumbers(a:number, b:number):number{
    return a+b;
}

// Soultion: Rest Parameters
// rest collects multiple things into one array, and we can apply methods into the array.
function calculateTotal(...prices:number[]){
    return prices.reduce((total:number, price:number): number => total+price, 0)
}

// using with any number of arguments
let total1 = calculateTotal(10,20,30)
let total2 = calculateTotal(10,20)
let total3 = calculateTotal(10,20,30,40,50,60)

console.log(total1, total2, total3);

/*
IMPORTANT:
there's one rule you must remember about rest parameters.

The rest parameter has to be the last parameter in your function.

Why this rule?

The word rest means everything that's remaining right?
So if you try to put another parameter after it, 
TypeScript has no way to know where the rest values end 
and where that next parameter begins.

It would be like saying collect everything remaining 
and then also collect one more thing.

That doesn't make logical sense.
*/

// Example:
// function calculateTotal(discount:number, ...prices:number[]){}

// -----------------------------------------------------------------------

// Spread operator : expanding arrays

/*
rest : collects multiple things into one array

spread : takes one array and expands it into multiple things
*/

let numbers = [10,5,20,15,25,7,80,1];
let max = Math.max(...numbers);

console.log(max);


// Copying array using spread operator

// problem with direct copying: it modifies the original array
const originalPrices = [100,200,300];
// const copiedPrices = originalPrices; // this doesn't create a copy, it is the same array "originalPrices" in memory

// copiedPrices.push(400);
// console.log(originalPrices); // [100,200,300,400]
// console.log(copiedPrices); // [100,200,300,400]

// using spread operator
let copiedPrices = [...originalPrices];
copiedPrices.push(400);
copiedPrices.push(500);
console.log("Original: ", originalPrices);
console.log("Copied: ", copiedPrices);

// ---------------------------------------------------------------------

// Spread with objects

let user = {name: "John", age: 30};
let updatedUser = {...user, email: "abc@email.com", name: "Jack"};

console.log(user);
console.log(updatedUser);


/*
Notes:

1. Rest parameters: (...)

Use three dots to collect multiple arguments into an array.

Perfect when you don't know how many values you will receive.

2. Spread operator: (...)
Spread operator also uses three dots, but to expand an array or object into individual pieces.

Useful for copying, passing to functions or combining data.

Same syntax.

Opposite purposes.

Both incredibly useful.

*/