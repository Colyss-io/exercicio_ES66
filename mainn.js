// Array de objetos com nome e nota
const alunos = [
    { nome: "Ana", nota: 7.5 },
    { nome: "Bruno", nota: 5.2 },
    { nome: "Carlos", nota: 6.0 },
    { nome: "Diana", nota: 8.3 },
    { nome: "Eduardo", nota: 4.9 }
];

// Função que retorna apenas os alunos com nota >= 6
function filtrarAprovados(listaAlunos) {
    return listaAlunos.filter(aluno => aluno.nota >= 6);
}

// Testando a função
const aprovados = filtrarAprovados(alunos);

// Exibindo o resultado
console.log("Alunos aprovados:");
aprovados.forEach(aluno => {
    console.log(`${aluno.nome} - Nota: ${aluno.nota}`);
});
