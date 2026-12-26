// Arrays in TS

// Problem: Multiple separate variables
let price1: number = 99.99;
let price2: number = 199.99;
let price3: number = 299.99;
// Imagine having 100 products...


// Solution : using arrays

// Method 1: square bracket syntax
let productPrices: number[] = [99.99, 199.99, 299.99, 399.99]
console.log(productPrices);

// Method 2: Array generic syntax
// in this method, array is called as generic because it accepts a data-type as a parameter
let discountPrices: Array<number> = [19.99, 29.99, 39.99, 49.99]
console.log(discountPrices);

// --------------------------------------------------------------------------------

// Adding elements in Array using push method
productPrices.push(100.99) 
productPrices.push(200.99) 
console.log(productPrices);

// Accessing array elements
let firstProductPrice = productPrices[0]
let secondProductPrice = productPrices[1]

console.log(firstProductPrice);
console.log(secondProductPrice);

// Getting Array length
let totalProducts = productPrices.length;
console.log(`We have ${totalProducts} products`);


// --------------------------------------------------------------------------------

// String Arrays
let emailList: string[] = [
    "user1@example.com",
    "user2@example.com",
    "user3@example.com",
];

// Adding to string array
emailList.push("user4@example.com")
emailList.push("user5@example.com")
console.log(emailList);


// Type safety in array
/*
One important feature of TypeScript arrays is that 
once you declare an array with a specific type, 
you cannot mix different types in the same array.
*/

let quantities: number[] = [10, 20, 30]
quantities.push(40);
// quantities.push("fifty"); // error: must be a number