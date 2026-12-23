let p1 = document.getElementById('p1');
let p2 = document.getElementById('p2');
let p3 = document.getElementById('p3');

document.getElementById('btn').onclick = function(){

    const price = Number(document.getElementById('price').value)
    const quantity = Number(document.getElementById('quantity').value)
    const descont = Number((document.getElementById('descont').value))

    const valor1 = price * quantity;
    const desc = descont/100 * valor1;
    const finalResult =  valor1 - desc;

    // alert(`O valor sem desconto é = ${valor1}kz`)
    // alert(`O desconto declarado é = ${descont}%`)
    // alert(`O valor do desconto em relação ao preço sem desconto é = ${desc}kz`)
    // alert(`O valor com desconto é = ${finalResult}Kz`)

    p1.textContent = `O desconto declarado é = ${descont}%`;
    p2.textContent = `O valor do desconto em relação ao preço sem desconto é = ${desc}kz`;
    p3.textContent = `O valor com desconto é = ${finalResult}Kz`;
    
}

