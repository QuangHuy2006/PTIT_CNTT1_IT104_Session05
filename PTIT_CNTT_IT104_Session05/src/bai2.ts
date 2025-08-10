class Student {
    id: number;
    age: number;
    email: string;
    constructor (id: number, age: number, email: string){
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
const student: Student[] = [];
student.push(new Student(0, 18, "nva@gmail.com"));
student.push(new Student(1, 19, "nvb@gmail.com"));
student.push(new Student(2, 20, "nvc@gmail.com"));
console.log(student);
