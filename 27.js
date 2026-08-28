let livros = [
    {
        titulo: "Dom Casmurro",
        autor: "Machado de Assis",
        anoPublicacao: 1899
    },
    {
        titulo: "O Cortiço",
        autor: "Aluísio Azevedo",
        anoPublicacao: 1890
    },
    {
        titulo: "Iracema",
        autor: "José de Alencar",
        anoPublicacao: 1865
    }
];

let titulos = livros.map(livro => livro.titulo);

console.log(titulos);
