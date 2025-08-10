class IVehicle{
    readonly id: number;
    name: string;
    protected year: number;
    private company: string;
    constructor(id: number, name: string, year: number, company: string){
        this.id = id;
        this.company = company;
        this.name = name;
        this.year = year;
    }
    getCompany (){
        return this.company;
    }
    printInfo(){
        console.log("id: ", this.id);
        console.log("year: ", this.year);
        console.log("name: ", this.name);
        console.log("company: ", this.company);
    }
}
const newCar = new IVehicle(1, "Toyota", 2025, "porsche");
newCar.printInfo();