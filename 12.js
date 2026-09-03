let animais = ["Cachorro", "Gato", "Cavalo"];

console.log(`Inserindo "Papagaio" e "Coelho" entre "Gato" e "Cavalo"`);
animais.splice(2, 0, "Papagaio", "Coelho");
console.log(animais);