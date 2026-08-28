function criarContador() {
    let contador = 0;

    return function() {
        contador++;
        return contador;
    };
}
const contador = criarContador();

console.log(contador()); 
console.log(contador()); 
console.log(contador()); 
console.log(contador()); 
console.log(contador()); 
console.log(contador()); 
