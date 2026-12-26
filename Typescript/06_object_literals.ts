// Object Literals

// Problem : Separate  variables for related data
let user_name: string = "Kartik"
let user_age: number= 30
let user_email: string = "abc@email.com"
let isActive: boolean = true
// imagine managing this for 100 users...

// Solution: using object literals
const user: any = {
    name: "Kartik",
    age: 30,
    email: "abc@email.com",
    isActive: true
}

// accessing object
console.log(user);

// accessing user properties
console.log(user.name); // Kartik
console.log(user.age); // 30
console.log(user.email); // abc@email.com

// Problem: No Type-Safety
const product = {
    title: "Laptop",
    price: "hello",
    isStock: true
} // can accidently add wrong properties or misspelled

// Solution: type annotation
let typeUser: {
    name: string,
    age: number,
    isActive: boolean
}  = {
    name : "Pratik",
    age : 31,
    isActive : true,
    // city : "Canada" // error: Object literal may only specify known properties, and 'city' does not exist in type
}

console.log(typeUser);


// Optional properties
let employee : {
    name: string,
    age: number,
    email?: string  // optional
} = {
    name: "Shivam",
    age: 31,
    // email: "abc@mail.com"
    // email is optional, so this is valid
}
console.log(employee);


// Nested Objects
let userWithAddress : {
    name: string,
    age: number,
    address: {
        city: string,
        street: string,
        pincode: number
    }
} = {
    name: "Rajat",
    age: 31,
    address: {
        pincode: 1234001,
        city: "Pune",
        street: "123 st west"
    }
}

// Accessing nested object properties
console.log(userWithAddress.address.city);
console.log(userWithAddress.address.pincode);
console.log(userWithAddress.address.street);


/*

object literals help you organize related data together, making your code more structured and maintainable.
Instead of having scattered variables, you have meaningful objects that represent real entities in your application.

*/