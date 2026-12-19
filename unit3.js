// // let college ="lpu"

// // function student()
// // {
// //     let name="abc"

// //     function introduce()
// //     {
// //         let course = 'ab'

// //le.log(counter());	//	1
// // console.log(counter());	//	2
// // console.log(counter());	//	3         console.log(college)
// //         console.log(name)
// //         console.log(course)
// //     }
// //     introduce()
// // }

// // student(); 



// // function	first()	{
// // let	x	=	"first";
// // function	second()	{
// // let	y	=	"second";
// // console.log(x);	//	looks	outside	and	finds	it
// // console.log(y);	//	found	in	its	own	box
// // }
// // second();
// // }
// // first();


// // console.log(name1);	//	undefined	(not	an	error)
// // var	name1	=	"Sam";
// // console.log(name1);	//	"Sam"

// // // console.log(city);	
// // // let	city	=	"Delhi";
// // // console.log(city);	//	"Delhi"














// // function	makeCounter()	
// // {
// //     let	count	=	0;
// // return	function	()	
// // {
// //     count	=	count	+	1;
// //     return	count;
// // };
// // }
// // const	counterA	=	makeCounter();
// // const	counterB	=	makeCounter();
// // console.log(counterA());	//	1
// // console.log(counterA());	//	2
// // console.log(counterB());	//	1	










// // function createWallet(startMoney)	
// // {
// //     let	money	=	startMoney;

// // return {
// //     addMoney(amount)	
// //     {
// //         money	=	money	+	amount;
// //         return	money;
// //     },
// //     getMoney()	 
// //     {
// //         return	money;
// //     }
// // }};

// // const	wallet	=	createWallet(10);
// // console.log(wallet.addMoney(500));	
// // console.log(wallet.getMoney());			
// // // console.log(wallet.money);	



// // for	(var	i	=	1;	i	<=	3;	i++)	
// //     {
// //             setTimeout(function	()	
// //             {
// //             console.log("var:",	i);	//	prints	4,	4,	4
// //             },	100);
    
// //         }
          
// // for	(let	j	=	1;	j	<=	3;	j++)	{
// // setTimeout(function	()	{
// // console.log("let:",	j);	//	prints	1,	2,	3
// // },	100);
// // }





// function	Person(name)
// 	{
// this.name	=	name;

//      }
// Person.prototype.sayHi	=	function	()	
// {
// return	"Hi,	I	am	"	+	this.name;
// };


// //  const	p1	=	new	Person("Riya");
// // const	p2	=	new	Person("Aman");
// // console.log(p1.sayHi());	//	"Hi,	I	am	Riya"
// // console.log(p2.sayHi());	//	"Hi,	I	am	Aman"

// // console.log(p1.hasOwnProperty("name"));		//	true,	it	is	p1's	own 
// // console.log(p1.hasOwnProperty("sayHi"));	//	false,	it	comes	from	the	prototype





// function Student(name,	grade)	{
// Person.call(this,	name);	//	reuse	Person's	setup
// this.grade	=	grade;
// }
// Student.prototype	=	Object.create(Person.prototype); ;

//  Student.prototype.study	=	function	()	{
// return	this.name	+	"	is	studying.";
// };
// const	s1	=	new	Student("Kabir",	10);
// console.log(s1.sayHi());		//	borrowed	from	Person
// console.log(s1.study());


// function    Teacher(name,	subject)
// {
//     Person.call(this,	name);
//     this.subject = subject;
// }

// Teacher.prototype = Object.create(Person.prototype);
// Student.prototype = Object.create(Person.prototype);

// Teacher.prototype.teach = function() 
// {
//     return this.name + " is teaching " + this.subject;

// }
// Teacher.prototype.sayage = function()
// {
//     return this.name + " is teaching " + this.subject + " "+ this.grade;
// }

// const t1 = new Teacher( "riya", "Math", 20)
// const t2 = new Teacher("Aman", "Science");
// // console.log(t1.sayHi());
// console.log(t1.sayage())
// // console.log(t2.sayHi());
// console.log(t2.teach());



// class	Animal	{
// constructor(name)	{
// this.name	=	name;
// }
// speak()	{
// return	this.name	+	"	makes	a	sound.";
// }
// }
// class	Dog	extends	Animal	{
// bark()	{
// return	this.name	+	"	says	Woof!";
// }
// }
// const	dog	=	new	Dog("Rex");
// console.log(dog.speak());	//	borrowed	from	Animal
// console.log(dog.bark());		//	Dog's	own	method



// console.log("A");
// setTimeout(()	=>
//     	{
//             console.log("B");

//     },10000 );
// console.log("C");


// setTimeout(()	=>	console.log("2	seconds"),	2000);
// setTimeout(()	=>	console.log("1	second"),	1000);
// console.log("Start")


// console.log("Before");
// let	end	=	Date.now()	+	2000;

//     while	(Date.now()	<	end)
//         	{
//     //	doing	nothing,	just	wasting	time	for	2	seconds
//     }
// console.log("After");
// //	Nothing	else	can	happen	during	those	2	seconds	—	the	page	freezes



// const	order	=	new	Promise((success,	fail)	=>	
//     {
//     let	foodIsReady = false;
//     if	(foodIsReady)	{
//         success("Here	is	your	food!");
//     }	
//     else	{
//         fail("Sorry,	food	is	not	ready.");
// }
// });

// order.then((message)	=>	{
// console.log(message);	
// });

// order.catch(message =>
// {
//     console.log(message);
// })




// function	checkAge(age)	{
// return	new	Promise((success,	fail)	=>	{
//     if	(age	>=	18)	{
//         success("You	can	vote!");
// }	
// else	{
//         fail("You	are	too	young	to	vote.");
// }
// });
// }	

// async	function	vote()	{ //  
// try	{
// const	message	=	await	checkAge(20);
// console.log(message);
// }	catch	(error)	{
// console.log(error);
// }
// }
// vote()



// function	checkAge(age)	{
// return	new	Promise((success,	fail)	=>	{
// if	(age	>=	18)	{
// success("You	can	vote!");
// }	else	{
// fail("You	are	too	young	not to vote.");
// }
// });

// }
// const	p1	=	checkAge(20);
// const	p2	=	checkAge(16);
// const   p3	=	checkAge(25);
// Promise.allSettled([p1,	p2, p3]).then((results)	=>	{
// results.forEach((r)	=>	console.log(r.status));
// //	
// });


// function	checkAge(age)	{
// return	new	Promise((success,	fail)	=>	{
// if	(age	>=	40)	{
// success();
// }	else	{
// fail();
// }
// });}

// async function main(){
//         const results = await Promise.allSettled([checkAge(20), checkAge(16), checkAge(25)]);
//         results.forEach((r) => console.log(r.status));
// }
// main();


// function checkAge(age) { 
//         return new Promise((resolve, reject) => 
//                 {
//                          if (age >= 18) 
//                                 {
//                                          resolve("You can vote!"); }
//                                           else
//                                                  { reject("You are too young to vote."); }
//                                          });
//                                          }

// async function check() { 
//         try 
//         {
//                  const result = await checkAge(15); console.log(result);
//                  }
//                   catch (error) 
//                         { 
//                                 console.log(error); } 
//                 }        

// check();












// console.log("1");
// setTimeout(()	=>	console.log("2	-	timer"), 0); // macrotask

// Promise.resolve().then(()	=>	console.log("3	-	promise"));  // microtask
// console.log("4");


// Promise.resolve().then(()	=>	
//         {
//                 console.log("first");

//                 Promise.resolve().then(()	=>	console.log("second"));

//                         Promise.resolve().then(()	=>	console.log("fourth"));

//                         Promise.resolve().then(()	=>	console.log("fifth"));

//                         Promise.resolve().then(()	=>	console.log("sixth"));
// });

// setTimeout(()	=>	console.log("third"),	0);


// async function asyn()
// {
//         const arr =[ Promise.resolve("1"), Promise.resolve("2"), Promise.resolve("3")];

//         const result = await Promise.allSettled(arr);
//         console.log(result);
// }
// asyn();

// setTimeout(()	=>	console.log("seventh"),	0);



// console.log("1");
// async	function	test()	{
// console.log("2");
// await	null;
// console.log("4");
// }
// test();
// console.log("3");







// //	Old	way
// function	add1(a,	b)	{
// return	a	+	b;
// }
// console.log(add1(2,8));



// const add = (a,b)=> a+b  
// console.log(add(2,5))





// const student = { name: "Ravi", age: 21 };

// const name = student.name;
// const age = student.age;

// console.log(name);



// const student = { name: "Ravi", age: 21 };
// const { name, age } = student;
// // const name = student.name;
// // const age = student.age;
// console.log(name);
// console.log(age);

// const arr = [1, 2, 3, 4, 5];
// const [first, second, third] = arr;
// // const first = arr[0];
// // const second = arr[1];
// console.log(first);
// console.log(third);




// const	user	={ profile:	
//                         {city:	"Mumbai"},
                        
//                         // address : {
//                         //         city : "Delhi"
//                         // }
//                 };
// console.log(user.profile?.city);			//	"Mumbai"
// console.log(user.address?.city); //	undefined	(no	error!) if do not want any error in the code ?




const message = document.getElementById("message"); 
const counter = document.getElementById("counter");

message.addEventListener("input", function() {

if (message.value.length > 0) {
    counter.textContent = "Characters: " + message.value.length;
} else {
    counter.textContent = "Characters: 0";
}
});