//const preco = window.prompt('Qual é o preço do produto que você deseja comprar?');
//const quantidade = window.prompt('Quantos produtos você deseja comprar?');

//console.log(preco * quantidade);


document.getElementById('btn').onclick = function(){

    const price = Number(document.getElementById('price').value);
    const quantity = Number(document.getElementById('quantity').value);

    console.log(parseInt(price * quantity));


}