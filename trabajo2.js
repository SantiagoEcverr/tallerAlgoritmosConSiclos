//imprimir numeros del 1 al 10

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

//Suma los 10 primeros numeros

let suma = 0;

for (let i = 1; i <= 10; i++) {
  suma += i;
}

console.log("La suma de los primeros 10 números es:", suma);

//generar la tabla de un numero dado 

function generarTabla(numero) {
  console.log(`Tabla del ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
}
generarTabla(9)

//contar veces que aparece "a" en una face 

function contarA(texto) {
  let contador = 0;

  for (let i = 0; i < texto.length; i++) {
    if (texto[i].toLowerCase() === 'a') {
      contador++;
    }
  }

  return contador;
}
let frase = "Analizar cadenas ayuda a aprender algoritmos";
console.log(`Cantidad de 'a':`, contarA(frase));

//para saber el factotial de un numero

function calcularFactorial(n) {
  if (n < 0 || isNaN(n)) {
    return "El número debe ser un entero no negativo.";
  }

  let factorial = 1;
  for (let i = 2; i <= n; i++) {
    factorial *= i;
  }

  return `El factorial de ${n} es ${factorial}.`;
}

console.log(calcularFactorial(9)); 

// filtar numero pares y devolver yn arrai

const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const pares = filtrarPares(numeros);

function filtrarPares(array) {
  if (!Array.isArray(array)) {
    return "Entrada inválida: se esperaba un array.";
  }

  return array.filter(num => typeof num === 'number' && num % 2 === 0);
}
console.log(pares); 

//calculo de la suma de los primeros numeros naturales

function sumaCuadrados(n) {
  if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
    return "Por favor ingresa un número natural válido (entero positivo).";
  }

  let suma = 0;
  for (let i = 1; i <= n; i++) {
    suma += i * i;
  }

  return `La suma de los cuadrados de los primeros ${n} números naturales es ${suma}.`;
}

console.log(sumaCuadrados(10)); 

//potencia de un numero sin usar operador **

function potencia(base, exponente) {
  if (typeof base !== 'number' || typeof exponente !== 'number' || !Number.isInteger(exponente)) {
    return "Entrada inválida: se espera un número base y un exponente entero.";
  }

  let resultado = 1;

  // Exponente positivo
  if (exponente >= 0) {
    for (let i = 0; i < exponente; i++) {
      resultado *= base;
    }
  } else {
    // Exponente negativo: calcular la inversa
    for (let i = 0; i < Math.abs(exponente); i++) {
      resultado *= base;
    }
    resultado = 1 / resultado;
  }

  return resultado;
}
console.log(potencia(5, 8));  
console.log(potencia(4, -2)); 

//funcion que genera y devuelve los primeros numeros naturales de la serie fibonacci

function generarFibonacci(n) {
  if (typeof n !== 'number' || n < 1 || !Number.isInteger(n)) {
    return "Por favor ingresa un número entero positivo.";
  }

  const serie = [];

  for (let i = 0; i < n; i++) {
    if (i === 0) {
      serie.push(0);
    } else if (i === 1) {
      serie.push(1);
    } else {
      serie.push(serie[i - 1] + serie[i - 2]);
    }
  }

  return serie;
}

console.log(generarFibonacci(10)); //define los numeros que quieres de la serie fibonacci

//tablas dado un numero 

function generarTablaMultiplicar(numero, hasta = 10) {
  if (typeof numero !== 'number' || !Number.isInteger(numero)) {
    return "Entrada inválida: se esperaba un número entero.";
  }

  const tabla = [];

  for (let i = 1; i <= hasta; i++) {
    tabla.push(`${numero} x ${i} = ${numero * i}`);
  }

  return tabla;
}

// Ejemplo de uso:
console.log(generarTablaMultiplicar(7));
