const prompt = require('prompt-sync')();

let frutas = ["Maçã", "Banana", "Laranja", "Manga", "Abacaxi", "Morango", "Uva", "Pera", "Melancia", "Kiwi"];

function create(fruta) {
    frutas.push(fruta);
}

function read() {
    return frutas;
}

function update(index, novaFruta) {
    if (index >= 0 && index < frutas.length) {
        frutas[index] = novaFruta;
    }
}

function del(index) {
    if (index >= 0 && index < frutas.length) {
        frutas.splice(index, 1);
    }
}

console.log("Frutas iniciais:", read());


create("Pitaya");
console.log("Dps que  adicionar Pitaya:", read());


update(2, "Tangerina");
console.log("Dps dde atualizar índice 2 para Tangerina:", read());


del(5);
console.log("Dps de deletar índice 5:", read());
