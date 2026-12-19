"use strict";
// // // let message: string = "Hello, TypeScript!";
// // // console.log(message);
Object.defineProperty(exports, "__esModule", { value: true });
async function getPosts() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
        throw new Error("Request failed: " + response.status);
    }
    const data = await response.json();
    return data;
}
getPosts()
    .then(posts => console.log(posts[0]?.title))
    .catch(err => console.error(err));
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
//# sourceMappingURL=hello.js.map