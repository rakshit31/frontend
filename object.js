
let student ={

    name: "rahul",
    age: 20,
    grade: "A",
    course: ["Mathematics", "Science", "History"],

    greet() {
        console.log("hello" + " " + this.name);
    }


};

// student.branch = "Computer Science";
// student.age =25

student.greet();

// delete student.grade;

// console.log(student.name); 
// console.log(student["name"])
// console.log(student.age);  
// console.log(student.grade); 
// console.log(student.course);
// console.log(student.address.city);

console.log(student)

