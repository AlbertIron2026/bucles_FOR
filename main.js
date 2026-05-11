// bucles FOR: se repite un codigo un numero determinado de veces
// bucles WHILE: no se sabe la cantidad de veces, es mientras se dé una condición, se repite el código

// EL BUCLE FOR CONTIENE 3 PARAMETROS respecto al contador del bucle (que normalmente es i pero puede ser otro):
// - valor inicial de i (normalmente es 0);
// - condición 'hasta donde llega i',
// - incremento de i (normalmente +1) i++ es i=i+1
/*
for (let i = 0; i < 10; i++) {
  document.write("<br>ahora i vale: " + i);
  document.write("<br>soy un pato y hago 'QUACK!'<br>");
}*/
/*
let numero = parseInt(
  prompt("dime un numero y te doy su tabla de multiplicar"),
);*/

// i-- es como decir i = i-1
/*for (let i = 10; i >= 0; i--) {
  document.write(numero + " x " + i + " = " + numero * i + "<br>");

  console.log("el pato " + i + " hace quack! jajajaja");
}
*/
// mostrar cuenta atrás de 50 a 20 de uno en uno
// inicio: 50
// fin: 20
// incremento: -1 (decremento)
// mostrar dentro del bloque el valor en cada momento
// ese valor es el contador de las vueltas (variable i)
/*
for (let i = 50; i >= 20; i--) {
  document.write("<br> la i vale " + i);
}*/

// Imprime los números pares entre dos números que introduzca el usuario

// dos numeros del usuario=
// crear dos variables
// con un prompt

// entre dos numero =
// bucle for, recorrer de uno en uno
// comprobar dentro del bucle si el numero es par o no
// sabemos que es par si el modulo es cero
// si lo divides entre dos, no hay resto = par
// solo si es par lo imprimes

// 1- pedir numeros
/*let numero1 = parseInt(prompt("dime el primer numero "));
let numero2 = parseInt(prompt("dime el segundo numero "));

//2- recorrer todos los numeros del primero al segundo
// para ver si son pares o no
for (let i = numero1; i <= numero2; i++) {
    document.write("<br>vamos por el numero" + i);
    //3- comprobar con un condicional si es par
    if(i%2===0){
        //4 si se da el caso, lo imprime
        document.write("<br><b>" +i + " es un número par </b> <br>");
    } 
}*/

// suma todos los numeros entre dos numeros del usuario

let numero1 = parseInt(prompt("dime el primer numero (menor)"));
let numero2 = parseInt(prompt("dime el segundo numero (mayor)"));
let suma = 0; // aqui iremos sumando

for(let i= numero1; i<= numero2; i++){
    document.write("<br>vamos por el numero: " + i + " y la variable suma vale " + suma);
    document.write("<br> la suma de " + i + " y " + suma + " da: " + (suma+i) + " <br>");
    suma = suma + i; //acumulador
} 

document.write("la suma final es: " + suma);


// esoterismo de los tipos de javascript:

let palabra = prompt("dime una palabra"); //pilla string (como texto)
let veces = parseInt(prompt("Cuantas veces quieres que se repita?")); // pasa a entero
console.log("antes de", typeof(veces));
console.log(veces +1);
//console.log("la suma de veces +1 es: ", veces +1);
console.log("sumar veces+1" + veces+1);

for(let i=1; i<=veces; i++){
    document.write(palabra + " ");
}

console.log(typeof(veces));