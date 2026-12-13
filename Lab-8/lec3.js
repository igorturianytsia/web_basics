let a = 5;
let str = "10";
let isActive = true;

a++; // 6 
a--; // 5 
let num = +str; 
console.log(num);
console.log(typeof num);

let negative = -a;
console.log(negative);

let isInactive = !isActive;
console.log(isInactive) 


console.log(typeof str); 


console.log(~5);

let user = { h: "7", age: 20 };
delete user.age;
console.log(user)

let x = 10;
let y = 3;


let sum = x + y;      
let diff = x - y;     
let mult = x * y;     
let div = x / y;      
let mod = x % y;      
let pow = x ** y;     


x += 5; 
y *= 2; 


console.log(10 == "10"); 
console.log(10 === "10"); 
console.log(x > y);       
console.log(x !== y);     


let a1 = true && false; 
let a2 = true || false;
let a3 = null ?? "guest"; 


console.log(5 & 1); 

let age = 18;


let status1 = (age >= 18) ? "Повнолітній" : "Неповнолітній";
console.log(status1); 


let number = 7;
let parity = (number % 2 === 0) ? "Парне" : "Непарне";
console.log(parity);  


const start = "Нехай завжди ";
const willBe = "буде ";
const lineBreak = ",\n";

const sun = "сонце";
const sky = "небо";
const mom = "мама";
const me = "буду я.";

const line1 = start.concat(willBe, sun, lineBreak);
const line2 = start.concat(willBe, sky, lineBreak);
const line3 = start.concat(willBe, mom, lineBreak);
const line4 = start.concat(me);

const poem = "".concat(line1, line2, line3, line4);

console.log(poem); 