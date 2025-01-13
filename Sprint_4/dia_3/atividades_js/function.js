
let corSite = "azul";
function resetaCor(cor, tonalidade){
    corSite = cor + tonalidade;
}

console.log(corSite);
resetaCor("verde", " claro")
console.log(corSite);

let carro = "Fusca";
function mudarCarro(modelo, cor, kmRodado){
    carro = modelo + ' ' + cor + ' KM: ' + kmRodado;
}

console.log(carro);
mudarCarro("Gol", "amarelo", 20000);
console.log(carro);