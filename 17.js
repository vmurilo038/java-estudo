let variavelg = "Sou uma variável global";

function atv () {
    let variavellocal = "Sou uma variável local";
    console.log(variavellocal);
    console.log(variavelg);
}

console.log(variavelg);
atv();