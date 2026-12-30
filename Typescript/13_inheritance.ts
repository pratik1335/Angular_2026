// Inheritance
/*

Inheritance is all about creating a new class by extending an existing class instead of creating a new class from scratch.

The child class "extends" the parent class.

You can create the objects for both parent class and child class also.

The parent class object contains the properties and methods of parent class only.

The child class object contains the properties and methods of both child class and parent class also.

That means whenever you created an object for the child class, it automatically includes all the properties and methods of parent class along with with the properties and methods of child class.

When the parent class has a constructor, the child class's constructor must call the parent class's constructor explicitly by using the "super" keyword.
*/


// parent class
class Person
{
    personName: string;
    personAge: number;

    constructor(personName: string, personAge: number){
        this.personName = personName;
        this.personAge = personAge;
    }
}

// child class extends parent class
class Employee extends Person
{
    // employeeName: string; // the person name is already present in the parent class so don't need this now
    salary: number;
    isActive: boolean;


    // constructor(employeeName: string, salary: number, isActive: boolean)
    // {
    //     this.employeeName = employeeName;
    //     this.salary = salary;
    //     this.isActive = isActive
    // }
    

    // in the child class's constructor you are require to receive four parameters i.e. personName, personAge, salary and isActive.
    constructor(personName: string, personAge: number, salary: number, isActive: boolean)
    {
        // child class's constructor must call the parent class's constructor explicitly by using the "super" keyword
        super(personName, personAge);
        this.salary = salary;
        this.isActive = isActive
    }

    getNetSalary() : number
    {
        let netSal: number;

        if(this.isActive === true){
            if(this.salary < 100000){
                netSal = this.salary - (this.salary * 10/100);
            }
            else{
                netSal = this.salary - (this.salary * 15/100)
            }
        }
        else{
            netSal = 0;
        }

        return netSal;
    }
}

// Array of objects
let employees : Employee[] = [
    new Employee("Pratik", 24, 800, true),
    new Employee("John", 51, 17000, true),
    new Employee("Miller", 36, 5600, false),
];

employees.push(new Employee("Anna", 43, 7300, true))

/*
// Objects
console.log("emp1:");
console.log(employees[0].personName);
console.log(employees[0].personAge);
console.log(employees[0].salary);
console.log(employees[0].isActive);
console.log(employees[0].getNetSalary());
console.log("");

console.log("emp2:");
console.log(employees[1].personName);
console.log(employees[1].personAge);
console.log(employees[1].salary);
console.log(employees[1].isActive);
console.log(employees[1].getNetSalary());
console.log("");

console.log("emp3:");
console.log(employees[2].personName);
console.log(employees[2].personAge);
console.log(employees[2].salary);
console.log(employees[2].isActive);
console.log(employees[2].getNetSalary());
*/

for(let i=0; i<employees.length; i++){
    console.log(`emp${i+1}`);
    console.log(employees[i].personName);
    console.log(employees[i].personAge);
    console.log(employees[i].salary);
    console.log(employees[i].isActive);
    console.log(employees[i].getNetSalary());
    console.log("");
}