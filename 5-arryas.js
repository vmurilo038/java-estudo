const pessoas = [
    {
        nome: "Murilo",
        idade: 18
    },

    {
        nome: "Matheus",
        idade:15
    },

    {
        nome: "Mikael",
        idade: 19
    },

    {
        nome: "Arthur",
        idade: 21
    }
]

let selecao = pessoas.filter(pessoa => pessoa.idade>=18);

console.log(selecao)