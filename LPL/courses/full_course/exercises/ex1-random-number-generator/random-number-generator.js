const mybutton = document.getElementById('roll');
const p = document.getElementById('myP');
const min =  1;
const max =  6;

let randomNumber;

mybutton.onclick = function(){

    randomNumber = Math.floor(Math.random() * max) + min;
    p.textContent = randomNumber;

}