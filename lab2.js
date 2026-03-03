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