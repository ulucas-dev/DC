let p1 = document.getElementById('p1');
let p2 = document.getElementById('p2');
let p3 = document.getElementById('p3');

document.getElementById('btn').onclick = function(){

    const price = Number(document.getElementById('price').value);

    const quantity = Number(document.getElementById('quantity').value);
    const desconto = Number(document.getElementById('desconto').value)

    const valor = price * quantity;
    const desc = desconto/100 * valor;
    const finalResult = valor - desc;

    if(isNaN(price) || isNaN(quantity) || isNaN(desconto)){

        alert("Dá uma olhada nos campos")

    }

    else if(price >= 0 || quantity >= 0 || desconto >=0 ){

        alert("Dá uma olhada nos campos")

    }

    else if (desconto > 100){

        alert("Desconto não pode ser mais do 100%")

    }

    else{

        p1.textContent = `O desconto declarado é = ${desconto}%`;
        p2.textContent = `O valor do desconto em relação ao preço sem desconto é = ${desc}kz`;
        p3.textContent = `O valor com desconto é = ${finalResult}Kz`;

    }

}