//--Primeiro Exemplo de uso--//

let time = 0;

if(time >= 12 && time <= 17){

    console.log("Good Afternoon")

}

else if(time < 12 && time > -1){

    console.log("Good morning")

}

else{

    console.log("Good night")

}

//-------------------------------------------//

//--Segundo Exemplo--//

let age = 19;
let hasLicence = true;

if(age >= 18){

    console.log("Podes dirigir");

    if(hasLicence){

        console.log("O jovem tem carteira de motorista")

    }

    else{

        console.log("Precisas de uma carteira de motorista")

    }

}

else{

    console.log("Não podes dirigir ")

}

//-------------------------------------------------//

//Terceiro Exemplo--//

let age2 = 16

if(age2 >= 18){

    console.log("Voçê pode entrar no site")

}

else{

    console.log("Voçê não pode entrar")

}

//------------------------------------------------------------//

//--Else if--//

let age3 =  -2;

if(age3 >= 18 && age3 <= 99){

    console.log("Voçê pode entrar")

}

else if(age3 >= 100){

    console.log("Voçê é velho demais, tás a fazer o que aqui??")

}


else if(age3 <= 8 && age3 > 0){

    console.log("Voçê é novo demais, nem devias ter acesso a um telefone")

}

else if(age3 == 0){

    console.log("Voçẽ não pode entrar, acabste de nascer ainda deves ter fluido aminotico no corpo")

}

else if(age3 < 0){

    console.log("Voçê tá de brincadeira, idade negativa cara vai se tratar")    

}

else{

    console.log("Voçê não pode entrar, tens que ter mais de 18 anos")

}

