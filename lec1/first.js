console.log("Sahil");
console.log("I love JS");

fullname="Tony Stark";
console.log(fullname);

price=25.20
console.log(price);

x=null;
console.log(x);

y=undefined
console.log(y);

isFollow=false;
console.log(isFollow);

fullname=25.25;
console.log(fullname);

fullname=true;
console.log(fullname)

// declaring variables - always use const and let never use var keyword.
let name="Tony Stark";
let age=25 // cannot be re-declared but can be updated
age=52 // age variable got updated
//let age=53// error since re-declaration is not allowed

let totalPrice=520.01;
console.log(name);
console.log(totalPrice);

const pi=3.14;
console.log(pi);

let a; //value undefined
//const b; // error: always need initializing value 

// DATA TYPES IN JS
//1.Primitive types     and     2.Non primitive
//numbers                       
//string                           
//boolean
//undefined
//null 
//Bigint
//let big=BigInt(25.250);
//console.log(big);

//2. Non Primitive
//object
const student= {
    fullName: "Rahul",
    age: 20,
    cgpa: 8.52,
    isPass: true
};
console.log(student.age);
student["age"] = student["age"] + 1;
console.log(student["age"]);

// let -> update kr sakte hai
//const -> update nhi kr sakte
// const obj ke keys -> update kr sakte hai

// Practice Questions
//Q1. Amazon Product
const product ={
    name: "Ball Pen",
    rating: 4.0,
    discount: 5,
    price: 270,
};

console.log(product.price);
console.log(product.discount);

//Q2. Instagram Product
const profile={
    fullname: "Sahil",
    bluetick: true,
    followers: 200,
    following: 15,
    posts: 18,
    description: "Hi my name is Sahil"

};

console.log(profile.fullname);
console.log(profile.description);
console.log(profile.posts);