//type of datas Number && String || tipo de dados Números no geral && Caracteres de texto(Letras)

let x = 100;

x = 123;

let age = 25;
let price = 10.99;
let gpa = 2.1;
let firtName = "Silvio";
let favoriteFood = "Pizza";
let email = "email@teste.com"


console.log(`My age is ${age}`);
console.log(`The price is: ${price}$`);
console.log(`Your gpa is: ${gpa}`);
console.log(typeof gpa);
console.log(`Your first name is: ${firtName}`);
console.log(typeof firstName);
console.log(`Your favorite food is: ${favoriteFood}`);
console.log(typeof favoriteFood);
console.log(`Your email is: ${email}`);
console.log(typeof email);

//-----------------------------------------//

//Booleans

let online = false;
let forSale = true;
let isStudent = true;

console.log(`Silvio is online: ${online}`);
console.log(`This car for sale: ${forSale}`);
console.log(`Enrolled: ${isStudent}`);

//-----------------------------------------//

//All 

let fullName = "Silvio Lucas";
let age2 = "20";
let isStudent2 = false;

document.getElementById('p1').textContent = `Your name is: ${fullName}`;
document.getElementById('p2').textContent = `You are: ${age2} years old`;
document.getElementById('p3').textContent = `Enrolled: ${isStudent2}`;


