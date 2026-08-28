let pessoa = {
    nome: "Murilo",
    Idade: 18
};
let endereco = {
    cidade: "Hidrolândia",
    estado: "CE"
};

let pessoacompleta = {
    ...pessoa, ...endereco
}


console.log (pessoacompleta);