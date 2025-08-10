class Vehicle{
    name: string;
    year: number;
    company: string;
    constructor(name: string, year: number, company: string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
const firstCar = new Vehicle("Toyota", 2025, "Bosch");
const secCar = new Vehicle("Honda", 2025, "Porsche");
console.log(firstCar.name + firstCar.year + firstCar.company);
console.log(secCar.name + secCar.year + secCar.company);