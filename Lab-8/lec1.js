var varString = "hello world";      
var varNumber = 10;                   
var varBoolean = true;                
var varObject = { 9: "6" };   
var varArray = [1, 2, 3];             
var varFunction = function() {};      
var varUndefined;                     
var varNull = null;                   


console.log("varString:", varString,"/", typeof varString);
console.log("varNumber:", varNumber, "/", typeof varNumber);
console.log("varBoolean:", varBoolean, "/", typeof varBoolean);
console.log("varObject:", varObject, "/", typeof varObject);
console.log("varArray:", varArray, "/", typeof varArray, "/", Array.isArray(varArray));
console.log("varFunction:", varFunction, "/", typeof varFunction);
console.log("varUndefined:", varUndefined, "/", typeof varUndefined);
console.log("varNull:", varNull, "/", typeof varNull);

var textVar = "100"; 
var numVar = 250;    


textVar = Number(textVar); 
numVar = String(numVar);  

console.log("textVar:", typeof textVar, "/", textVar); 
console.log("numVar:", typeof numVar, "/", numVar);

var strValue = "50";
var numValue = 50;

console.log(strValue == numValue);
console.log(strValue === numValue);

var secretNumber = 12345; 
var key = 777;            


var encrypted = (secretNumber * 2) + key;
console.log("Зашифроване число:", encrypted); 


var decrypted = (encrypted - key) / 2;
console.log("Дешифроване число:", decrypted); 