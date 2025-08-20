
/*
Encapsulamiento 📦: Cada archivo es su propio módulo. Las variables, funciones o clases 
 declaradas en un archivo son privadas por defecto. No contaminan el scope global.
 Exportar (Exponer) 📤: Usas la palabra clave export para hacer que una función, 
 variable o clase sea visible y utilizable por otros módulos. Hay dos tipos 
 principales de exportación:
  - Nombrada (Named Export): Permite exportar múltiples valores desde un módulo.
  - Por Defecto (Default Export): Permite exportar un único valor como el "principal" 
    del módulo. Solo puede haber uno por archivo.
*/

//esto es una jaula más grande, necesitamos un "pasaporte" que podemos exportar
//import pages from "../pages/pages.js" // importación con ruta relativa
import pages from "/assets/pages/pages.js";

console.log("Páginas disponibles: ", pages)

const API_URL = "https//api.example.com/data"; //va en mayúscula PYTHON CASE porque no cambia para nada

function calculateIVA(amount) {
    return amount * 0.16;
}

function formatPrice(price) {
    return `$${price.toFixed(2)} MNX`;
}
//exportación nombrada
export { calculateIVA, API_URL};
// exportación por defecto
export default formatPrice;