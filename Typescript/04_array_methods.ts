// Array methods in TS

const myProductPrices: number[] = [99.99, 199.99, 20.99, 299.99, 50.99, 399.99];

// 1. "MAP" : transform each element and store them in a new array
// No change in the original array
// apply 10% discount to all prices

const discountedPrices = myProductPrices.map(price =>  price * 0.9)
// const discountedPrices = myProductPrices.map(price =>  (price * 0.9).toFixed(2))

// Use toFixed(2) to keep exactly 2 digits after the decimal point.
// However, remember that toFixed() returns a string, not a number

console.log(discountedPrices); // [ 89.991, 179.991, 269.99100000000004, 359.99100000000004 ]

// -------------------------------------------------------------------------------------------

// 2. filter() - get items that match the condition
// get all premium products (which price > 150)

const allPremiumProducts = myProductPrices.filter(price => price > 150)
console.log(allPremiumProducts);


// -------------------------------------------------------------------------------------------

// 3. find() - get first matching item
// get first premium product (price > 150)
const premiumProduct = myProductPrices.find(price => price > 150)
console.log(premiumProduct);


// -------------------------------------------------------------------------------------------

// 4. reduce() - accumulate to a single value
// calculate total price
const totalPrice = myProductPrices.reduce((total, price) => {
    return total+price;
}, 0);
console.log(totalPrice);


// -------------------------------------------------------------------------------------------

// 5. FOREACH - execute a function for each item (no return)
myProductPrices.forEach(price => {
    console.log(`Processing payment for $${price}`);
})


// -------------------------------------------------------------------------------------------

// 6. SOME - check if atleast one item matches
const hasAffordableItem = myProductPrices.some(price => price < 100)
console.log(hasAffordableItem); // true


// -------------------------------------------------------------------------------------------

// 7. EVERY - check if every item matches
const isAllPremium = myProductPrices.every(price => price > 50)
console.log(isAllPremium); // true


// -------------------------------------------------------------------------------------------

// 8. INCLUDES - check if array contains value
const hasSpecificPrice = myProductPrices.includes(199.99);
console.log(hasSpecificPrice); // true


// -------------------------------------------------------------------------------------------

// 9. INDEXOF - find position of an item
// const position = myProductPrices.indexOf(299.99);
// console.log(position); // 2

const position = myProductPrices.indexOf(299);
console.log(position); // -1


// -------------------------------------------------------------------------------------------

// 10. SORT - Arrange items in order, modifies the exisiting array

// 1. Sort in ascending order
myProductPrices.sort((a,b) => a-b);
console.log(myProductPrices); // [ 20.99, 50.99, 99.99, 199.99, 299.99, 399.99 ]

/*
1. if a-b = -ve then [a,b]
2. if a-b = 0 then same order
3. if a-b = +ve then [b,a]
*/

// 2. Sort in descending order
// myProductPrices.sort((a,b) => b-a);
// console.log(myProductPrices); // [ 399.99, 299.99, 199.99, 99.99, 50.99, 20.99 ]

/*
1. if b-a = -ve then [b,a]
2. if b-a = 0 then same order
3. if b-a = +ve then [a,b]
*/