/** 
 * Complejidad Temporal -> O(n)
 * Complejidad Espacial -> O(n)
 * Complejidad Auxiliar -> O(1)
*/ 

function linearSearch(arreglo, clave) { // CE: O(n)
    for(let indice = 0; indice < arreglo.length; indice++) { // CT: O(n) CE: O(1)
       if(arreglo[indice] === clave) { // CT: O(1) 
        return indice // CT: O(1)      
       }
    }

    return -1 // CT: O(1) 
}