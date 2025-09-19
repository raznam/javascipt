console.log("Hello World");
//This is a  single comment;
/*This is a multi
  line comment
 line 5
 */

 /*comparison operator
 Equal to ==
 Equal to & type ===
 Not equal to !=
 Not Equal to & type !==
 */
let a= 5;
let b=2;
console.log(a==b);
console.log(a!=b);
let c="5"
console.log(a==c); //o/p true bcoz js converts string into number then compare it.

// but I want to check strictly then:
console.log(a===c); //o/p false
console.log(a!==c); //o/p true



// CONDITIONAL STATEMENTS
//if statement and if - else statement
 let age=15
 if (age>=18){
  console.log("You Can Vote!");
 }
else{
  console.log("You cannot Vote")
}

let n=5;
if(n%2==0){
  console.log("Even");
}
else{
  console.log("odd");
}

if (age<18){
  console.log('Junior');
}
else if (age> 60){
  console.log('Senior');
}
else{
  console.log("middle");
}

let node='dark';
if(node=='dark') console.log(node);


//TERNARY OPERATOR: condtion?true op:false op
let res=age>18? "adult":"not adult";
console.log(res);



