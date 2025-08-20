import productList from "./product.js";

const TAX_RATE = 0.16;

/**
 * Función que calcula el subtotal
 */
function sumaSubtotal() {
    let subtotal = 0;
    for (let elemento of productList){
        subtotal+= elemento;
    }
    return subtotal;
}

/**
 * Función que calcula el impuesto
 */
function calculaIva(subtotal) {
    let montoIVA = subtotal*TAX_RATE;
    return montoIVA;
}

export {sumaSubtotal}
export {calculaIva, TAX_RATE}