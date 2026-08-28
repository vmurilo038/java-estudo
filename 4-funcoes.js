function somar(...numeros){
    return numeros.reduce((total, numero) => total + numero, 0);
}

console.log(somar(2, 3, 6, 10));