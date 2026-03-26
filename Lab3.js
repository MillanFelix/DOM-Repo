//Ficha: Day #18 JS Arrays e Objectos
//Lab 1
//Desafios:
//Mostrar o primeiro estudante 
//Mostrar o último estudante
//Alterar um nome 
//dicionar novo estudante
let estudantes=["Ana","Carlos","Joao","Paulo","Maria"];
console.log(estudantes[0]);
console.log(estudantes[4]);
estudantes[1]="Roberto";4
estudantes.push("Abia");
console.log(estudantes);
//Lab 2
//Desafio:
//Mostrar nome no console 
//Alterar cidade 
//Adicionar campo experiencia

let aluno={
    nome:"ana",
    idade:20,
    cidade:"Maputo",
    curso:"Programação"
};
console.log(aluno.nome);
console.log(aluno.idade);
aluno.experiencia="1 ano";
aluno.cidade="Beira";
console.log(aluno);
//Lab 3
//Desafios:
//Mostrar preço do Laptop 
//Mostrar nome do segundo produto 
//Adicionar produto novo 
//Alterar preço de um produto
let produtos=[{nome:"Laptop",preco:45000},
    {nome:"Mouse",preco:800},
    {nome:"Teclado",preco:1500}
]
console.log(produtos[0].nome);
console.log(produtos[0].preco);
console.log(produtos[1].nome);
produtos.push({nome:"Monitor",preco:12000})
produtos[0].preco=10;
//TPC
//Mostrar título do primeiro filme 
//Adicionar novo filme 
//Alterar ano de um filme 
//Mostrar no console
let filmes=[
    {titulo:"Avatar",ano:2009},
    {titulo:"Matrix",ano:1999}
]
console.log(filmes[0].titulo);
filmes.push({titulo:"Avatar",ano:2009});
filmes[0].ano=2020;
for(let i=0;i<filmes.length;i++){
    console.log(filmes[i].titulo + " custa: " + filmes[i].ano);
}
//Lab 7
//Requisitos:
//Salvar tarefas 
//Recuperar no load 
//Atualizar sempre que modificar




//DevX Lab Final — Mini Task Manager
//Requisitos:
//-Pesquisa com debounce 
//-Persistência 
//-Contador automático
//-Adicionar 
//-Remover 
//-Concluir 
//-Filtro
// 