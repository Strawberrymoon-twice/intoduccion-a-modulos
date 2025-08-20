
/*
  Es bueno tener la fuente abierta para que el ide auto
  complete la información.  
*/

import { calculateIVA, API_URL} from "./assets/js/utils.js";
import formatPrice from "./assets/js/utils.js";
//aquí función no lleva paréntesis, porque  solo la 
//exportamos y no queremos que se ejecute en este momento
/*Se puede renombrar al importar usando la sintaxis `as`:
*/
/*
 Se puede renombrar al importar usando la sintaxis `as`:
 import { calculateIVA as calcularIVA } from "./assets/js/utils.js";
 import formato from "./assets/js/utils .js";
*/

console.log("Este es un módulo de JS")
const productPrice = 100;
const iva = calculateIVA(productPrice);
console.log("El iIVA del producto es: ", iva );
console.log("El IVA formateado es:", formatPrice(iva));
console.log("La URL de la API es: ", API_URL)




