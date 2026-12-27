/*
// Problem: Repeating calculation logic
let myLaptop = 1500;
let laptopDiscount = myLaptop * 0.1; // 10% discount
let laptopFinal = myLaptop - laptopDiscount;

let phone = 800;
let phoneDiscount = phone * 0.15; // 15% discount
let phoneFinal = phone - phoneDiscount;

Imagine if the calculation logic needs to change 
Maybe the business wants to add tax after discount,
or apply some special rules.
*/

// Solution : Reusable functions
function calculateDiscount(price:number, discountPercent:number): number{
    const discountAmount = price * (discountPercent / 100)
    const finalPrice = price - discountAmount
    return finalPrice
}

// using the function
let laptopPrice = calculateDiscount(1500, 10);
let phonePrice = calculateDiscount(800, 15)
console.log(laptopPrice, phonePrice);


// Optional parameters (problematic)
function greetUser(name: string, age?: number): string{
    return `Hello ${name}, you are ${age} years old`;
    // problem: age might be undefined
}

console.log(greetUser("Pratik")); // age will be undefined

// Default parameters (better)
function calculateTax(amount: number, taxRate: number = 18): number{
    return amount + (amount * taxRate / 100);
}

let withDefaultTax = calculateTax(1000)
let withCustomTax = calculateTax(1000, 12);

console.log(withDefaultTax, withCustomTax);


// ------------------------------------------------------------------------------------

/*
// Arrow Function

why do we use arrow functions?

They are shorter to write, especially for simple functions.

And they work really well with array methods, which we use a lot in modern JavaScript and TypeScript.
*/

const multiply = (a:number, b:number) : number => {
    return a*b;
}

console.log(multiply(10,30));


/*

Notes:

functions are the building blocks of any application.

They help you organize code into reusable chunks, avoid repetition, 
and make your code easier to maintain and test.

Always use proper type annotations for parameters and return values, 
because that's how TypeScript can help you catch errors early before your code runs.
*/