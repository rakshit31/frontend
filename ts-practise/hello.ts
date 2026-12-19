// // // let message: string = "Hello, TypeScript!";
// // // console.log(message);

// // function add2(a: string, b: string): number { return parseInt(a) + parseInt(b); }
// // add2("5", "3");



// // let marks: number[] = [78, 85, 90]; 
// // marks.push(95);
// // marks.push(88);
// // console.log(marks); 



// // let student: [string, number] = ["Asha", 20];
// // console.log(student[0]);   

// // function greet(age: number, name: string): string {
// //   return "Hello, " + age + "name: " + name;
// // }
// // console.log(greet(25, "ABC"));  // "Hello, 25"



// // const square = (n: number): number => n * n * n;
// // console.log(square(5));  // 125




// // let book: { title: string; pages: number; author?: string } = {
// //   title: "Learn TS",
// //   pages: 200,
// // };
// // book.pages = 220; 
// // console.log(book);  // { title: "Learn TS", pages: 220 }




// // let u: unknown = 5;
// // // u.toUpperCase();   // Error: u is 'unknown'
// // if (typeof u === "number") {
// //   console.log(u.toFixed(2));   // OK after checking
// // }






// // interface Student {
// //   id: number;
// //   name: string;
// //   email?   : string;        // optional
// //   readonly rollNo: string;   // cannot be changed after creation
// // }
// // const s1: Student = { id: 1, name: "Asha",  rollNo: "CS101" };
// // s1.name = "Asha K"; 
// //        // OK
// // // s1.rollNo = "CS999";    // Error: read-only property
// // function printStudent(s: Student): void {
// //   console.log(s.id + " - " + s.name);
// // }
// // printStudent(s1)




// // let id: string | number;
// // id = 101;        // OK
// // id = "A-101";    // OK
// // // id = true;    // Error


// // function printId(id: string | number): void {
// //   console.log("ID is " + id);
// // }
// // printId(5);
// // printId("X9");



// // type Status = "pending" | "approved" | "rejected";
// // let orderStatus: Status = "pending";
// // orderStatus = "approved";     // OK
// // console.log(orderStatus);  // "approved"

// // orderStatus = "done";      
// // // Error: not one of the three allowed words
// // type Grade = "A" | "B" | "C";
// // function remark(g: Grade): string {
// //   if (g === "A") return "Excellent";
// //   if (g === "B") return "Good";
// //   return "Needs work";
// // }




// // type Person = { name: string; age: number };
// // type Employee = { company: string; salary: number };
// // type CompanyWorker = Person & Employee;
// // const w: CompanyWorker = {
// //   name: "Kiran",
// //   age: 28,
// //   company: "TechCorp",
// //   salary: 50000,
// // };
// // console.log(w)






// // function firstNumber(arr: number[]): number { return arr[0]; }
// // function firstString(arr: string[]): string { return arr[0]; }
// // // Repeating the same logic for each type is wasteful



// // function first<T>(arr: T[]): T {
// //   return arr[0];
// // }
// // const n = first<number>([10, 20, 30]);     // n is number
// // const s = first<string>(["a", "b"]);       // s is string
// // const m = first<boolean>([true, false]);   // m is boolean





// // interface Box<T> {
// //   value: T;
// // }
// // const numBox: Box<number> = { value: 42 };
// // const strBox: Box<string> = { value: "hello" };




// // class Stack<T> {
// //   private items: T[] = [];
// //   push(item: T): void { this.items.push(item); }
// //   pop(): T | undefined { return this.items.pop(); }
// //   size(): number { return this.items.length; }
// // }
// // const stack = new Stack<number>();
// // stack.push(1);
// // stack.push(2);
// // console.log(stack.pop());   // 2
// // // stack.push("x");   





// // function printLength<T extends { length: number }>(item: T): void {
// //   console.log(item.length);
// // }
// // printLength("hello");        // 5
// // printLength([1, 2, 3]);      // 3 
// // // printLength(100);    





// // // interface ApiResponse<T> {
// // //   success: boolean;
// // //   data: T;
// // //   message?: string;
// // // } 

// // // interface User { id: number; name: string }
// // // const res1: ApiResponse<User> = { success: true, data: { id: 1, name: "Asha" } };
// // // const res2: ApiResponse<string[]> = { success: true, data: ["a", "b"] };




// // let city = "Ludhiana";     // inferred as string
// // let count = 10;            // inferred as number
// // // city = 5;               // Error - TypeScript remembers it is a string
// // const colors = ["red", "green"];     // string[]
// // function double(n: number) {         // return type inferred as number
// //   return n * 2;
// // }




// // function show(value: string | number) {
// //   if (typeof value === "string") {
// //     console.log(value.toUpperCase());   // here value is string
// //   } else {
// //     console.log(value.toFixed(2));      // here value is number
// //   }
// // }
// // show("hello")
// // show(2)




// // function printName(name?: string) {
// //   if (name) {
// //     console.log(name.length);     // name is string here
// //   } else {
// //     console.log("No name given");
// //   }
// // } 



// // // interface Dog { bark(): void }
// // // interface Cat { meow(): void }
// // // function makeSound(pet: Dog | Cat) {
// // //   if ("bark" in pet) pet.bark();    // pet is Dog
// // //   else pet.meow();                  // pet is Cat
// // // }






 
// // function logDate(d: Date | string) {
// //   if (d instanceof Date) console.log(d.getFullYear());
// //   else console.log(d);
// // }








// // // With strictNullChecks:
// // let name: string = "Asha";
// // // name = null;                 // Error
// // let maybe: string | null = null;  // OK - you said null is allowed




interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
async function getPosts(): Promise<Post[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  if (!response.ok) { 
    throw new Error("Request failed: " + response.status);
  }
  const data: Post[] = await response.json();
  return data;
}
getPosts()
  .then(posts => console.log(posts[0]?.title))
  .catch(err => console.error(err));

async function request<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error("HTTP " + res.status);
  return (await res.json()) as T;
}
interface Todo { id: number; title: string; completed: boolean }
async function loadTodo(): Promise<void> {
  const todo = await request<Todo>("https://jsonplaceholder.typicode.com/todos/1");
  console.log(todo.title);        // TypeScript knows 'title' exists
}
loadTodo().catch(err => console.error(err));







// type Role = "admin" | "teacher" | "student";
// interface User {
//   id: number;
//   name: string;
//   email: string;
//   role: Role;
//   createdAt: Date;
//   phone?: string;           // optional
// }
// const user: User = {
//   id: 1,
//   name: "Asha",
//   email: "asha@example.com",
//   role: "student",
//   createdAt: new Date(),
// }; 
// type NewUser = Omit<User, "id" | "createdAt">;     // data to send when signing up
// type UserUpdate = Partial<NewUser>;                // any subset when editing
// type UserPreview = Pick<User, "id" | "name">;      // only what a list needs
// const update: UserUpdate = { name: "Asha K" };     // OK, other fields optional
// const roleCount: Record<Role, number> = {
//   admin: 1,
//   teacher: 5,
//   student: 120,
// }