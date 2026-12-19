// // export function add(a, b) {
// //     return a + b;
// // }

// // export function multiply(a, b) {
// //     return a * b;
// // }

// // export function subtract(a, b) {
// //     return a - b;
// // }

// // export function divide(a, b) {
// //     if (b === 0) {
// //         throw new Error("Cannot divide by zero");
// //     }
// //     return a / b;
// // }

// // i am giving a function to add two numbers 
// // and export it to main.js file and import it in main.js file 
// // and use it there.




// // export	default	function	greet(name)	{
// // return	"Hello,	"	+	name;
// // }

// // function student(name , course){

// //     this.name = name;
// //     this.course = course;
// // }

// // student.prototype.getDetails = function() {
// //     return this.name + " is enrolled in " + this.course;};

// // export default student;




// // function student(name , course){

// //     this.name = name;
// //     this.course = course;
// // }

// // student.prototype.getDetails = function() {
// //     return this.name + " is enrolled in " + this.course;
// // }

// // student.prototype.getresult = function() {
// //     return new Promise((resolve)=>{
// //         setTimeout(() => {
// //             const result = this.name + " has completed the course " + this.course;
// //             resolve(result);
// //         }, 3000);
// //     })
// // }

// // export default student;


// const students = [ { name: "Rakshit Bansal", rollNo: 101, course: "BTech CSE", result: "Pass" },
//      { name: "Rahul Sharma", rollNo: 102, course: "BTech CSE", result: "Pass" }, 
//      { name: "Aman Verma", rollNo: 103, course: "BTech CSE", result: "Fail" } ]; 
// const studentPrototype = { details: function() { console.log("Name:", this.name); 
//         console.log("Roll No:", this.rollNo);
//         console.log("Course:", this.course); } }; 
     
// students.forEach(student => { Object.setPrototypeOf(student, studentPrototype); });
//  function getResult(student) 
//  {
//      return new Promise((resolve) => { setTimeout(() => 
//         { 
//             resolve(student.result); }, 3000); }); }
//              export { students, getResult };

















// function add(a,b)
//         {
//             return a + b;
//         }
//         function calculate()
//         {


//             let x=10;
//             let y=20;

//             let result= add(x,y)

//             console.log(result)
//         }

//         calculate();












export function add(a, b) {
  return a + b;
}
export function subtract(a, b) {
  return a - b;
}






