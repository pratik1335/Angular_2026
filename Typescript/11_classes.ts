// classes in typescript:

// creating a class
class Product{
    // properties
    name: string;
    price: number;
    quantity: number;

    // constructor : no return type
    // Constructors are special methods that automatically run when you create a new object from a class,
    // and they make initializing objects much more convenient.
    constructor(name: string, price: number, quantity: number){
        // left side represents the property of the class
        // right side represents the parameters
        this.name = name;
        this.price = price;
        this.quantity = quantity;
    }

    // method
    displayInfo() : void{
        console.log(`${this.name} costs ${this.price} and we have ${this.quantity} in stock`);
    }
};

// creating an instance (object) from the class
// let laptop = new Product()
let laptop = new Product("Gaming Laptop", 1500, 10);

// setting properties, not needed if we have defined constructor
// laptop.name = "Laptop";
// laptop.price = 1500;
// laptop.quantity = 10;

// Getting the method
console.log(laptop.displayInfo());

// creating another instance
let mouse = new Product("Mouse", 250, 20);

// mouse.name = "Mouse";
// mouse.price = 250;
// mouse.quantity = 20;

mouse.displayInfo()


/*
Notes:

So basically a class is like a cookie cutter or a mold.

You define the shape once, and then you can create as many objects as you want, all with the same structure.

Each object gets its own copy of the properties, but they all share the same methods.

This makes your code organized and consistent.

All products in your application will have the exact same properties and methods.

No confusion, no inconsistency.

*/