// 1. Variables y tipos de datos

let nombre = "Juan";
let edad = 21;
let esEstudiante = true;

console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("Es estudiante:", esEstudiante);

let sinValor;
let valorNulo = null;

console.log("Sin valor:", sinValor);
console.log("Valor nulo:", valorNulo);

let nacimiento = Number(prompt("Ingresa tu año de nacimiento"));
let edadCalculada = 2026 - nacimiento;

console.log("Tu edad es:", edadCalculada);

let num1 = Number(prompt("Ingresa el primer número"));
let num2 = Number(prompt("Ingresa el segundo número"));

console.log("La suma es:", num1 + num2);

let edadUsuario = Number(prompt("Ingresa tu edad"));

if (edadUsuario >= 18) {
    console.log("Puedes entrar");
} else {
    console.log("No puedes entrar");
}

let numero = Number(prompt("Ingresa un número"));

if (numero > 0) {
    console.log("Es positivo");
} else if (numero < 0) {
    console.log("Es negativo");
} else {
    console.log("Es cero");
}

let contador = 1;
let limite = Number(prompt("Ingresa un número para contar"));

while (contador <= limite) {
    console.log(contador);
    contador++;
}

let contraseña = "";

while (contraseña !== "1234") {
    contraseña = prompt("Ingresa la contraseña");
}

console.log("Contraseña correcta");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}

let tabla = Number(prompt("Ingresa un número para la tabla"));

for (let i = 1; i <= 10; i++) {
    console.log(`${tabla} x ${i} = ${tabla * i}`);
}