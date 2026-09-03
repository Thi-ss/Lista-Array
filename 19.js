let numeros = [50, 10, 100, 5, 25, 1];
numeros.sort((a, b ) => a - b );

console.log(`Ordem correta: ${numeros}`);

// É necessário adicionar (a, b ) => a - b ao sort pois desse modo, o programa executa esse cálculo, que organiza de forma crescente.
