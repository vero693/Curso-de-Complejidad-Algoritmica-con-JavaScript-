/** 
 * Complejidad Temporal -> O(log n)
 * Complejidad Espacial -> O(1)
 * Complejidad Auxiliar -> O(1)
*/ 

function isPowerOfTwo(n) { // CE: O(1)
    if(n < 1) { // CT: O(1)
        return false
    }

    let numeroDividido = n // CT: O(1) CE: O(1)

    while(numeroDividido !== 1) { // CT: O(n)
        if(numeroDividido % 2 !== 0) { // CT: O(1)
            return false
        }
        numeroDividido = numeroDividido / 2 // CT: O(1)
    }

    return true
}