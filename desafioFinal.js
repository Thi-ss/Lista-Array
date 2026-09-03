let alunos = [
    "Thiago",
    "Rosa",
    "Kevin",
    "Pamela",
    "Leticia",
    "Manu",
    "Duda",
    "Marina",
    "Paloma",
    "Vinícius"
];

let existe = "Thiago";
console.log(`O array inclue ${existe}? ${alunos.includes(existe)}`);
console.log(`Qual o índice do ${existe}? ${alunos.indexOf(existe)}`);
console.log(`Uma parte da lista inclue: ${alunos.slice(0, 3)}`);
console.log(`Removendo um aluno: ${alunos.splice(8, 1)}`);
console.log(`Inserindo um aluno... ${alunos.splice(7, 0, `Athena`)}`);
console.log(`Ordenando alunos: ${alunos.sort()}`);
console.log(`Invertendo a lista: ${alunos.reverse()}`);
console.log(`Exibindo a lista como texto: ${alunos.join(`, `)}`)


