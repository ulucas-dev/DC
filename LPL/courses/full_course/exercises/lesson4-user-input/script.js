let userName;

//userName = window.prompt("What is you username")

//console.log(userName);

document.getElementById('mySubmit').onclick = function(){

    userName = document.getElementById('text').value;
    document.getElementById('myH1').textContent = `Hello ${userName}, you're Welcome`

}

