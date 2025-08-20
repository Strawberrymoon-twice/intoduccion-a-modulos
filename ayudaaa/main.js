console.log (`Esto si funciona`)

import { sumaSubtotal } from "./cart.js"
import { calculaIva, TAX_RATE } from "./cart.js"



let subtotal = sumaSubtotal();
let iva=calculaIva(subtotal);
let total = subtotal + iva
console.log(`El total de los productos es: $${subtotal.toFixed(2)}`);
console.log(`El importe de IVA es: $${iva.toFixed(2)}`);
console.log(`El total de compra es: $${total.toFixed(2)}` );