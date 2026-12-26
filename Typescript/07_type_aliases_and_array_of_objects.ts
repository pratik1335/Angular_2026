// type aliases

// Problem: Repeating type definitions (Voilating DRY principle)

let product1 : {
    name: string,
    price: number,
    catagory: string,
    inStock: boolean
} = {
    name: "Laptop",
    price: 10000,
    catagory: "Electronics",
    inStock: true,
}

let product2 : {
    name: string,
    price: number,
    catagory: string,
    inStock: boolean
} = {
    name: "Phone",
    price: 1000,
    catagory: "Electronics",
    inStock: false,
}

let product3 : {
    name: string,
    price: number,
    catagory: string,
    inStock: boolean
} = {
    name: "Mouse",
    price: 250,
    catagory: "Electronics",
    inStock: true,
}


// Solution: using type aliases
type Product = {
    name: string,
    price: number,
    catagory: string,
    inStock: boolean
}

let laptop: Product = {
    name: "Laptop",
    price: 10000,
    catagory: "Electronics",
    inStock: true
}

let mouse: Product = {
    name: "mouse",
    price: 1000,
    catagory: "Electronics",
    inStock: false
}


// Array of objects
let products: Product[] = [
    {name: "Laptop", price: 10000, catagory: "Electronics", inStock: true},
    {name: "Mouse", price: 250, catagory: "Electronics", inStock: false},
    {name: "Monitor", price: 5000, catagory: "Electronics", inStock: true},
    {name: "Keyboard", price: 500, catagory: "Electronics", inStock: true},
]

console.log(products);


// Filter products in stock
let availableProducts = products.filter(product => product.inStock === true );
console.log(availableProducts);


// SORT products by price (low to high) : ascending order
let sortedByPrice = products.sort((a, b) => a.price - b.price);
// if a.price - b.price is -ve then [a,b]
// if a.price - b.price is 0 then no change in order
// if a.price - b.price is +ve then [b,a]  
console.log(sortedByPrice);
// console.log(products);


// Combine Filter and Sort
let affordableInStock = products
    .filter(product => product.inStock === true)
    .sort((a,b) => a.price - b.price)

console.log(affordableInStock);


// Type aliases for other types
type userId = string | number;
let userIdValue : userId = "user" // valid
userIdValue  = 123  // valid

type status = "pending" | "approved" | "rejected"
let orderStatus : status = "pending"
orderStatus = "approved" // valid
// orderStatus = "other" // not valid


/*

Use of TypeAliases
1. avoid repetetion
2. Organized code
3. Meaningful names for complex types

Use a type aliase whenever the same structure repeats more than once 

*/