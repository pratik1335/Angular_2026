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
    constructor(name: string, price: number, quantity: number = 0){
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
let laptop = new Product("Gaming Laptop", 1500);

// setting properties, not needed if we have defined constructor
// laptop.name = "Laptop";
// laptop.price = 1500;
// laptop.quantity = 10;

// Getting the method
laptop.displayInfo()

// creating another instance
let mouse = new Product("Mouse", 250);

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


Constructor:

TypeScript actually forces you to provide all the required parameters when creating an object.

If I try to create a product without passing the required values, TypeScript shows an error.

This is great for type safety because it prevents you from accidentally creating incomplete objects.

You cannot forget to set important properties.

The constructor makes them mandatory.


Sometimes you might want some parameters to be optional in the constructor.

For example, maybe the quantity has a default value of zero.

If not specified, you can do this by adding a default value in the constructor parameter.


So basically, constructors make object creation clean and efficient.

Instead of manually setting each property, you pass the values once and the constructor does all the work.

It also ensures that your objects are properly initialized with all required data from the start.
*/