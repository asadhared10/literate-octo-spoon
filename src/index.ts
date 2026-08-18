// 1. Define the Vehicle interface
export interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// 2. Implement the Car class that implements the Vehicle interface
export class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// 3. Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2023);

// 4. Call the start method on the instance
console.log(`Vehicle Info: ${myCar.year} ${myCar.make} ${myCar.model}`);
myCar.start();
