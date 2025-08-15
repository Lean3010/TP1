// 1) Escribe un programa de una sola linea que haga que aaprezca en la pantalla un alert que diga "un mensaje"

// alert("un mensaje");

// 2) Escribe un programa de una sola línea que escriba en la pantalla un texto que diga «Hello World» (document.write).

// document.write("hello world");

// 3) Escribe un programa de una sola línea que escriba en la pantalla el resultado de sumar 3 + 5.

// document.write(3 + 5);

// 4) Escribe un programa de dos líneas que pida el nombre del usuario con un prompt y escriba un texto que diga «Hola nombreUsuario»

//let nombre = prompt(" cual es tu nombre?");
//document.write("hola " + nombre);

// 5) Escribe un programa de tres líneas que pida un número, pida otro número y escriba el resultado de sumar estos dos números.

//let num1 = prompt("Escribi el primer numero:");
//let num2 = prompt("Escribi el segundo numero:");
//document.write(parseInt(num1) + parseInt(num2));

// 6) Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor

//let num1 = parseInt(prompt("Escribi el primer numero:"));
//let num2 = parseInt(prompt("Escribi el segundo numero:"))

//if (num1 > num2) {
  //  document.write("El " + num1 + " es el numero mas grande");
//} else if (num2 > num1) {
  //  document.write("El " + num2 + " es el numero mas grande");
//} else {
  //  document.write("los dos numeros son iguales");
//}

// 7) Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.

//let a = parseInt(prompt("Primer número:"));
//let b = parseInt(prompt("Segundo número:"));
//let c = parseInt(prompt("Tercer número:"));

//let mayor;

//if (a >= b && a >= c) {
//  mayor = a;
//} else if (b >= a && b >= c) {
//  mayor = b;
//} else {
//  mayor = c;
//}

//document.write("El " + mayor + " es el número más grande");

// 8) Escribe un programa que pida un número y diga si es divisible por 2

//let numero = parseInt(prompt("Escribí un número:"));

//if (numero % 2 === 0) {
//  document.write("El número " + numero + " es divisible por 2");
//} else {
//  document.write("El número " + numero + " no es divisible por 2");
//}

//9.- Escribe un programa que pida una frase y escriba las vocales que aparecen

//let frase = prompt("Escribí una frase:");
//let vocales = ""; // acá vamos a ir guardando las vocales que encontremos

//for (let i = 0; i < frase.length; i++) {
  //let letra = frase.charAt(i).toLowerCase(); // obtenemos cada letra y la pasamos a minúscula

 // if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") {
  //  vocales += letra + " "; // agregamos la vocal encontrada
 // }
//}

//document.write("Vocales encontradas: " + vocales);

//10.- Escribe un programa que pida un número y nos diga si es divisible por 2, 3, 5 o 7 (sólo hay que comprobar si lo es por uno de los cuatro

//let numero = parseInt(prompt("Escribí un número:"));

//if (numero % 2 === 0) {
 // document.write("El " + numero + " es divisible por 2.");
//} else if (numero % 3 === 0) {
 // document.write("El " + numero + " es divisible por 3.");
//} else if (numero % 5 === 0) {
//  document.write("El " + numero + " es divisible por 5.");
//} else if (numero % 7 === 0) {
 // document.write("El " + numero + " es divisible por 7.");
//} else {
//  document.write("El " + numero + " no es divisible por 2, 3, 5 ni 7.");
//}

//11.- Añadir al ejercicio anterior que nos diga por cuál de los cuatro es divisible (hay que decir todos por los que es divisible)

//let numero = parseInt(prompt("Escribí un número:"));
//let mensaje = "El " + numero + " es divisible por: ";
//let divisible = false;

//if (numero % 2 === 0) {
//  mensaje += "2 ";
//  divisible = true;
//}
//if (numero % 3 === 0) {
 // mensaje += "3 ";
//  divisible = true;
//}
//if (numero % 5 === 0) {
//  mensaje += "5 ";
//  divisible = true;
//}
//if (numero % 7 === 0) {
//  mensaje += "7 ";
//  divisible = true;
//}

//if (divisible) {
//  document.write(mensaje);
//} else {
//  document.write("El " + numero + " no es divisible por 2, 3, 5 ni 7.");
//}
