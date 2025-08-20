


console.log("Alcance de bloque en JavaScript");
//Variables definidos dentro de un bloque no son
//  accesibles fuera de él. Llaves de apertura.
//Es como una pequeña jaula
{
   let x = 10;
    const y = 20;
    var z = 30; // var tiene un alcance de función, no de bloque
    console.log("Dentro del bloque: x =", x, ", y =", y);
}

//Las interpolaciones no son bloque de códigos
//`hola${}`
console.log("Fuera de bloque: z =", z);//30
//console.log("Fuera de bloque: x =", x);//Uncaught ReferenceError: x is not defined
//console.log("Fuera de bloque: y =", y);






for (let i = 0; i< 3; i++) {
    var j = 100;
    const k = 200;
    console.log("Dentro del bucle for; i =", i, "j = ", j, "k = ", k)
    //0,1 2 .. 100. 200
}
//console.log("Fuera del bucle for: i =", i); // Uncaught referenceError: i is not defined
console.log("Fuera del bucle : j =", j);





// ===================================================
/* 
 Reasignación y redeclaración de variables
 Variables con let u const no pueden ser declaradas en el mismo bloque.
 Variables declaradas con var pueden ser redeclaradas en el mismo código, pero no es recomendable.
 Variables declaradas con let pueden ser reasignadas, pero no redeclaradas en le mismo bloque.
 Variables const no pueden ser reasignadas ni redelcaradas en un mismo bloque.
 Variables declaradas con var
*/
 
{
    let a;
   // let a;Identifier 'a' has already been declared
   const b = 10;
   //b = 20; //Assignment to constant variable. 
   // const b = 20;Identifier 'b' has already been declared
   var c= 30;
   var c = 40; // var puede ser redeclarada.
    //esto es otro bloque de código: BlOQUE DE CÓDIGO ANIDADO
    // Dentro de un bloque anidadeo las variables pueden ser redclaradas sin
    //afectar al bloque externo.
   {
        let a = 50;
        const b = 60;
        var c = 70; //se expresa este, porque no tiene límite de bloque
        console.log("Dentro del bloque anidado : a =", a, ",b = ",b, "c =",c); //50, 60, 70
   }
    console.log("Fuera del bloque anidado: a =". a, "b =", b,"c =",c); //15, 10, 70 porque var no tiene alcance de bloque

}





/*
 Ejemplo de bloque anidado con for
*/
for (let i = 0; i < 3; i++) {
    let a = 100 + i; // let tiene un alcance de bloque
    const b = 200 + i; // const tiene un alcance de bloque
    var c = 300 + i; // var tiene un alcance de función
    console.log("Dentro del bucle for: i =", i, ", a =", a, ", b =", b, ", c =", c); // 100, 200, 300
    for (let j = 0; j < 2; j++) {
        let a = 400 + j; // let tiene un alcance de bloque
        const b = 500 + j; // const tiene un alcance de bloque
        var c = 600 + j; // var tiene un alcance de función
        console.log("Dentro del bucle anidado: j =", j, ", a =", a, ", b =", b, ", c =", c); // 400, 500, 600
    }
}




{
    {
        let a = 2;
        var b = 3;
        var c = a + b;
    }
    //var c = a + b;//Uncaught ReferenceError: a is not defined
}

/**
 Variables declaradas con var,let y const enn una función, no de un bloque
 */

function myFunction() {
    let varx = 10;
    const vary = 20;
    var varz = 30; // var tienen un alcance de función, no de bloque
    console.log("Dentro de la función: x =", varx, "y =", vary, "z =", varz); //10, 20, 30
    
}

myFunction();
    //console.log("Dentro de la función: z =", varz); //z no definido porque var es limitado por la función.
    //console.log("Dentro de la función: x =", varx); //x no definido.
    //console.log("Dentro de la función: x =", varx); //x no definido.
    
    
/*
 Contaminación del espacio de nombre global.
    Variables globales declaradas con var se agregan al objeto global (window en navegadores).
    Variables globales declaradas con let y const no se agregan al objeto global.
    Esto ayuda a evitar la contaminación del espacio de nombres global.
 

 */
var globalVar = "Soy una variable global con var";
let globalLet = "Soy una variable global con let";
const globalConst = "Soy una variable global con const";
    
    