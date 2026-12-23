let valor = Number(document.getElementById('countLabel').textContent);

document.getElementById('subButton').onclick = function(){

    valor--;
    document.getElementById('countLabel').textContent = valor;

}

document.getElementById('igButton').onclick = function(){

    valor = 0;
    document.getElementById('countLabel').textContent = valor;

}

document.getElementById('adButton').onclick = function(){

    valor++;
    document.getElementById('countLabel').textContent = valor;

}