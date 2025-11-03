function biggestOne(num1, num2, palabra) {
  if (num1 > num2) return num1;
  if (num2 > num1) return num2;
  return palabra[0] + palabra[palabra.length - 1];
}

function ej2() {
  let salida = document.getElementById("salida");
  let a = biggestOne(16, 2, "Haz");
  let b = biggestOne(3, 3, "Haz");
  salida.textContent = `biggestOne(16,2,"Haz") → ${a}\n` +
                       `biggestOne(3,3,"Haz") → ${b}`;
}