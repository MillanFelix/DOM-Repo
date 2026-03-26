//ex1
let nameinput=document.getElementById("curso");
let durationinput=document.getElementById("duracao");
let studentsinput=document.getElementById("student");
let button=document.getElementById("button");
button.addEventListener("click",function(){
let nome=nameinput.value;
let duration=parseInt(durationinput.value);
let students=parseInt(studentsinput.value);

console.log(nome);
console.log(duration);
console.log(students);
});
//ex2
let idadeinput=document.getElementById("idade");
button1.addEventListener("click",function(){
let idade=parseInt(idadeinput.value);
if(idade>=18){
    console.log("Você é maior de idade.");
}else{
    console.log("Você é menor de idade.");
}});
//Mini Desafio Final
let price=document.getElementById("price");
let dicontount=document.getElementById("desconto");
button2.addEventListener("click",function(){
let priceValue=parseFloat(price.value);
let discountValue=parseFloat(dicontount.value);
let finalPrice=priceValue-(priceValue*discountValue/100);
console.log("O preço final com desconto é: " + finalPrice);
});
//Done