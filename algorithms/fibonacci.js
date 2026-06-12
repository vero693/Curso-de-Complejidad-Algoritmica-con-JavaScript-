/** 
 * Complejidad Temporal -> O(n)
 * Complejidad Espacial -> O(1)
 * Complejidad Auxiliar -> O(1)
*/

function fibonacci(numero) { // CE: O(1)
    const secuenciaFibonacci = [1] // CT: O(1) CE: O(1)
    let valorPrevio = 0 // CT: O(1) CE: O(1)
    let valorActual = 1 // CT: O(1) CE: O(1)

    if(numero === 1) { // O(1)
        return secuenciaFibonacci // CT: O(1)
    }

    let i = numero - 1 // CT: O(1) CE: O(1)

    while(i) {
        valorActual += valorPrevio // O(n)
        valorPrevio = valorActual - valorPrevio // CT: O(n)
        secuenciaFibonacci.push(valorActual) // CT: O(n) CE: O(n)
        i -= 1 // CT: O(n)
    }

    return secuenciaFibonacci // CT: O(1)
}