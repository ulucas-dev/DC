let x = "pizza";
let d = '0'
let y = "pizza";
let z = "pizza";

x = Number(x);//NaN(resultado) por que não tem como converter de String(letra[Nem toda String é letra]) para Númerico,   Mas olhe lá até por que num caso '0' faria sentido por que ai já não estariamos a falar só do tipo de dados mas também o valor por isso daria pra fazer a conversão

d = Number(d);//Aqui a conversão daria certo

y = String(y);//Não faz sentido converter já que o tipo do valor da variavel já era string

z = Boolean(z);//Resultado será sempre true a menos que o valor da variavel seja nulo ou indefinido

console.log(x, typeof x);
console.log(y, typeof y);
console.log(z, typeof z);
console.log(d, typeof d);