let radius;
const Pi = 3.1415;

document.getElementById('calculate').onclick = function(){

    radius = Number(document.getElementById('radius').value);
    circunference = 2 * Pi * radius;
    
    circunference = parseInt(circunference)
    document.getElementById('myH1').textContent = `The circunference is igual to ${circunference}cm;`

}