let musicas = [
    "Crybaby",
    "Tunnel Vision",
    "Death",
    "Void",
    "Strawberry Shortcake",
    "Monopoly Man",
    "Bakery",
    "Pluto"
];

console.log(`A playlist inclui Crybaby? ${musicas.includes("Crybaby")}`);
console.log(`E em qual índice está a música Crybaby? ${musicas.indexOf("Crybaby")}`);
console.log(`Seleção de músicas: ${musicas.slice(2, 3)}`);
console.log(`Removendo uma música: ${musicas.splice(1, 1)}`);
console.log(`Ordenando a playlist: ${musicas.sort()}`);
console.log(`Invertendo a playlist: ${musicas.reverse()}`);
console.log(`Playlist final: ${musicas.join(` - `)}`);