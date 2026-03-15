//desafio 1
let title = document.getElementById("title");
let bt = document.getElementById("button");

bt.addEventListener("click", function() {
    title.innerText = "Altered text";
    title.style.color = "blue";
});
//lab4
let name=document.getElementById("");
let butt=document.getElementById("button log");


//lab5


//mini projecto final
let nameinput=document.getElementById("nome");
let idadeinput=document.getElementById("idade");
let button=document.getElementById("btnInscrever");
let result=document.getElementById("resultado");

button.addEventListener("click",function(){
    let nome=nameinput.value;
    let idade=parseInt(idadeinput.value);

    console.log(idade);

    if(idade<18){
        resultado.innerText = "Erro: você precisa ter 18 anos ou mais para se inscrever.";
        resultado.style.color = "red";
    }else{
        resultado.innerText = "Inscrição feita com sucesso!";
        resultado.style.color = "green";
    }

});