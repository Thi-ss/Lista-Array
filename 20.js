let produtos = [
    "Arroz",
    "Feijão",
    "Macarrão",
    "Leite",
    "Café",
    "Açúcar"
];

console.log(`O array inclue café? true or false? ${produtos.includes("Café")}`);
console.log(`A posição do café é no índice: ${produtos.indexOf("Café")}`);
console.log(`Cópia parcial do array: ${produtos.slice(4, 6)}`);
console.log(`Removendo o leite da lista: ${produtos.splice(3, 1)}`);
console.log(`Lista em texto: ${produtos.join(`, `)}`);
