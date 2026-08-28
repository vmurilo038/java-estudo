function saudacao(nome = "Visitante", mensagem = "Bem-vindo!") {
    return `${mensagem}, ${nome}!`;
}

console.log(saudacao("Carlos"));

console.log(saudacao());
