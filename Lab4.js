//Ficha: loops 2
//Crie um loop que mostre números de 1 até 20.
for(let i=1;i<=20;i++){
    console.log(i);
}
//Mostre apenas números pares entre 1 e 20.
for(let i=2;i<=20;i+=2){
    console.log(i);
}
//Use um loop para percorrer um array
const linguagens=["HTML","CSS","JavaScript","React"];
for(let i=0;i<=3;i++){
    console.log("Estou a aprender "+linguagens[i]);
}
//Crie um array de alunos:
const alunos=["Paulo","Ana","Carlos","Joana"];
for(let i=1;i<=4;i++){
    console.log("alunos "+i+": "+alunos[i]);
}
//Crie um programa que:
//tem um array de números
//soma todos os números
//mostra o total
const numbers=[3,6,7,9,1,2];
let sum=0;
for(let i=0;i<=5;i++){
    sum+=numbers[i];
}
console.log(sum);
//Crie um programa que conte quantos números pares existem num array. 
const numeros=[3,6,9,12,15,18];
let j=0;
for(let i=0;i<=numeros.length-1;i++){
if(numeros[i]%2==0){
    j++;
}
}
console.log("O array tem "+j+"numeros pares");
//Crie um programa que: tenha um array com 5 nomes   use loop mostre:
const nam=["Joao","Maria","Pedro","Enzo","Kelly"];
for(let i=0;i<=4;i++){
    console.log("Bem-vindo, "+nam[i]);
}
//Done
