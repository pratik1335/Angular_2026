// tuples in TS
// Tuples are a special type of array with fixed length and fixed types.

// Problem with regular arrays:
let locationArray: number[] = [18.098, 67.5689];
locationArray.push(10.679);  // can add more elements - NO RESTRICTIONS

// Solution : using tuples

// Creating a tuple
let coordinates : [number, number] = [18.098, 67.5689];

// trying to create with one value - ERROR
// let coords1 : [number, number] = [18.098]; // error: must have 2 elements

// trying to create with three value - ERROR
// let coords2 : [number, number] = [18.098, 67.5689, 100.786]; // error: too many elements

// tuple with different types
let httpResponse: [number, string] = [200, "success"] 

// wrong type in second position
// let httpResponse2: [number, string] = [200, 404] // second must be a string

// Accessing tuple elements
let statusCode = httpResponse[0]; // 200
let message = httpResponse[1]; // success

// De-structuring tuple
const [code, msg] = [200, "success"]  // code: 200, msg: success



// Use tuples when your data has a definite structure 
// that shouldn't change where the position and type of each element matters.

let userRecord: [string, number, boolean] = ["Pratik", 31, true]