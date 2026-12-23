let p1 = document.getElementById('p1');
let p2 = document.getElementById('p2');
let p3 = document.getElementById('p3');

document.getElementById('btn').onclick = function(){

    const price = document.getElementById('price').value;

    const quantity = document.getElementById('quantity').value;
    const desconto = document.getElementById('desconto').value

    const valor = price * quantity;
    const desc = desconto/100 * valor;
    const finalResult = valor - desc;

    
    if(price === "" || quantity === "" || desconto === ""){
        
        alert("Preencha bem os campos")
        
    }

    else if(isNaN(price) || isNaN(quantity) || isNaN(desconto)){

        alert("Os campos só podem ser preenchidos com números")

    }

    else if(price <= 0 || quantity <= 0){

        alert("O preço ou a quantidade não podem ser igual a 0")

    }

    else if (desconto > 100 ){

        alert("Desconto nao pode ser mais que 100")

    }

    else{

        p1.textContent = `O desconto declarado é = ${desconto}%`;
        p2.textContent = `O valor do desconto em relação ao preço sem desconto é = ${desc}kz`;
        p3.textContent = `O valor com desconto é = ${finalResult}Kz`;

    }

}