class Employee{
    name: string;
    protected company: string;
    private phone: string;
    constructor(name: string, company: string, phone: string){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    getPhone(): string{
        return this.phone;
    }
    printInfo(){
        console.log("name: ", this.name);
        console.log("company: ", this.company);
        console.log("phone: ", this.phone);
    }
}
const employee = new Employee("Nguyen Van A", "Toyota", "0123456789");
employee.printInfo();