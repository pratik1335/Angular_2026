// console.log("Hello TS")

// var : it is function scoped that can lead to bugs

// let : it is block scoped which solves the bugs which can arises due to var

function showMessage() : void{
    if(true){
        // var message : string = "Hello from inside the block"
        let message : string = "Hello from inside the block"
        console.log(message);
    }

    // console.log(message); // error: can't find name 'message'
    
}

console.log(showMessage());


// const: use const by-default (i.e. URLs)

const username = "Pratik"
// username = "Kartik" // error: Cannot assign to 'username' because it is a constant

// let : use let when reassigning the value is needed
// var : never use var in modern TS

// ---------------------------------------------------------------------------------------------

// 1. number
const productPrice: number = 200.99
const downloadCount: number = 1000 
const rating: number = -10
const temperature: number = -10

// ----------------------------------------------------------------------------------------------

// 2. string : represents text data
const apiEndpoint: string = "https://api.example.com"
const authToken: string = "Bear xyz1234"
const welcomeMessage: string = `Welcome to our team`
const companyName: string = "xyz"

// ----------------------------------------------------------------------------------------------

// 3. boolean: perfect for flags and status checks
const isAuthenticated: boolean = true;
const hasSubscription: boolean = false;
const isLaoding: boolean = true;

// ----------------------------------------------------------------------------------------------

// 4. "any" : no type-safety, try to avoid it to use
let responseData: any = {"name": "Pratik", "age": 30};
// console.log(responseData.toUpperCase()); // compiles, crashes at runtime
// TypeError: responseData.toUpperCase is not a function


// ----------------------------------------------------------------------------------------------

// 5. "unknown" : safer than "any" 
// TS forces you to check the type before using the value, which is not happening in "any"
// you can't directly access its value, or invoke any of its properties or methods, 
// unless you explicitly typecast it.

let responseData2: unknown = {"name": "Pratik", "age": 30};
// console.log(responseData2.toUpperCase()); // error: 'responseData2' is of type 'unknown'

const a: unknown = {name: "Pratik", "age": 31};
// console.log(a.name);  // not allowed

if(typeof a === 'object' && a != null && "name" in a){
    console.log(a.name);
}


// ----------------------------------------------------------------------------------------------

// void : absence of return value, nothing is returned
// null : absence of value
// undefined : absence of value, variable is declared but not assigned

let profilePicture: null = null;
let notAssigned: undefined = undefined;


// ----------------------------------------------------------------------------------------------

// Imnportant feature of TS
// type inference : TS can automatically detect types based on the value you assign

let inferredNumber = 42;
// inferredNumber = "Hello" // Error: Type 'string' is not assignable to type 'number'


// Summary:
/*

1. const: use it by default to avoid unexpected overwrites
2. let: when you need to reassign the value
3. var: to ensure safety
4. number
5. string
6. boolean
7. any: disables type checking (use it sparingly)
8. unknown: safer than any for unknown data

9. let count = 10 // inferred as number
10. let username = "Pratik" // inferred as string
11. let isActive = 10 // inferred as boolean

*/
