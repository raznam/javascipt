//LOOPS IN JS
console.log("Apna College");
// for loop
for (let i=1; i<=5; i++){
    console.log("Apna College");
}

// while loop
let j=5;
while(j>=0){
    console.log("Pi");
    j--;
}
 
// do-while loop
let k=10;
do{
    console.log("Hero");
}while(k<10);


// for-of loop: iterate over arrays and string
let str="Sahil Khan";
for( let i of str){
    console.log("i=", i);
}

let st="javascript";
let len=0;
for(let i of st){
    len++
}
console.log("Size of the String:",len);

//for-in loop: used for objects - returns keys 

let student={
    fullname: "Sahil",
    age: 20,
    class: 12,
    sub: "PCB"
};

for(let i in student){
    console.log(i);
}

for (let key in student){
    console.log("key=", key, "value=", student[key]);
}

let i=0
for(i=0; i<100;i++){
    if(i%2==0){
        console.log(i);
    }
}

// GAME: GUESS GAME NUMBER

let gameNumber=25;
let userNum=prompt("Guess the Number:");
while(userNum != gameNumber){
    userNum=prompt("You entered wrong number. Guess number")
}
console.log("Congratulations");

// String
let str1="Apna college";
let str2='Pikachu';
console.log(str1);
console.log(str2);

//Properties of String
n=str1.length
console.log(str1[1], str1[2], str1[3]); //o/p -> p n a

// templete literates : we can also 
let specialString= `This is a templete literates`;
console.log(specialString)
console.log(typeof specialString);

// escape characters
console.log("Apna\nCollege");
console.log("Apna\tCollege"); //len- 12 not 13

//String Methods in JS
str.toUpperCase(); // cretes new string does nt change original string.
console.log(str); //strings are immutable
str1.toLowerCase();
console.log(str1.toLowerCase());
str.trim() //removes whitespaces

str3=str1.slice(0,5);
console.log(str3); // Apna

str1.concat(str2);

str.replace(searchVAl, newVal);

str.charAt(idx);





