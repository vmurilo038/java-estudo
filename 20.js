function criarContador() {
    let chamadas = 0;

    return function() {
        chamadas++;
        console.log("A função foi chamada " + chamadas + " vezes");
    };
}

const contar = criarContador();

contar();
contar();
contar();
contar();