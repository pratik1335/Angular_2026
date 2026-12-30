// Access Modifiers
/*
We are protecting important data while still keeping  our class easy to use 

Access modifiers help you decide:
1. Exposed to outside world
2. Internal to the class

It makes the code cleaner
It prevents bugs that could happen if someone accidentely changed something they should not.
*/

class newProduct{
    private id : number;  // can't be changed from outside, it is a unique id so it should be read only
    public name: string; // can be changed
    public price: number; // can be changed
    public quantity: number; // can be changed

    constructor(name: string, price: number, quantity: number){
        this.id = Date.now() // set once during creation
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    // access/read the private property using the public method
    public getId() : number   // safe read access
    {
        return this.id;
    }

    displayInfo(){
        return `The ${this.name} costs ${this.price} and we have ${this.quantity} in stock`
    }
}

let newLaptop = new newProduct("Gaming laptop", 1500, 10);
newLaptop.name = "Pro gaming laptop"
// newLaptop.id = 10; // Error: Property 'id' is private

// use public method to read the id
console.log(newLaptop.getId());


newLaptop.displayInfo()