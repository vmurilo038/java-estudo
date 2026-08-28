function media (...numeros) {
    const somar = numeros.reduce ((total, numero) => total + numero, 0);
    return soma / numeros.length
}
console.log(media(10, 3, 8));
