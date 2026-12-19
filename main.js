// import {add} from './math.js';
// console.log(add(2, 8));
// console.log(add(2, 5));

// import {multiply} from './math.js';
// console.log(multiply(2, 5));



// import	greet	from	"./greet.js";	//	no	curly	braces	needed	for	default
// console.log(greet("Zara"));


// import student from './math.js';

// const student1 = new student ("ravi", "BCA");
// console.log(student1.getDetails());
// student1.getresult().then((result) => {
//     console.log(result);
// });









import { students, getResult } from "./math.js"; 
students.forEach(student => { 
    student.details(); 
    console.log("result"); 
    
    getResult(student).then((result) => { 
        console.log("Result:", result); console.log(" "); });
     });