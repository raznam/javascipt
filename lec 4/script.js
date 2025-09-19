//ARRAYS (these are objects in JS)

let marks=[96.52, 88.4, 56.65, 100];
let info=["ironman", "power", "hulk"];

console.log(marks);
console.log(marks,length); //property
console.log(info);

//Array Indices
console.log(marks[0]);
console.log(marks[1]);

//update
marks[0]=66;
console.log(marks); // arrays are mutable

//Arrays Methods
let veggies =["potatoes", "apple", "litchi",];
veggies.push(chips);
veggies.push("paneer", "chips", "choco");

let delItem=veggies.pop() 

console.log(veggies.toString());
console.log(marks.toString());

let marvel_heroes=["Thor", "Hulk"];
let dc_heroes=["Superman","Batman", "Joker"];

let hero=marvel_heroes.concat(dc_heroes);
console.log(hero);
/*unshift() -> add to start
shift() -> delete from start and return */

//slice() does not change original array

let marvelhero=["ironman","batman","superman","hulk"];
console.log(marvelhero.slice(0,2));
console.log(marvelhero.slice(1));

//splice() -> add, remove, replace
let arr=[1,2,3,4,5,6,7];
arr.splice(2,2,101,102);
console.log(arr)
//Add element
arr.splice(2,0,101);
//delete element
arr.splice(3,1);
//replace elements
arr.splice(3,1,101);