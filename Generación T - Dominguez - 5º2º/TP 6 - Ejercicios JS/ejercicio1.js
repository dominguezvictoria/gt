function evaluarRendimiento(nota) {
  if (nota < 2) return "Muy mal";
  else if (nota < 5) return "Mal";
  else if (nota < 6) return "Tan cerca pero tan lejos";
  else if (nota < 8) return "Bien!";
  else if (nota <= 10) return "Muy bien!!";
  else return "Nota fuera de rango";
}

function ej1() {
  let salida = document.getElementById("salida");
  let notas = [1, 3, 5.5, 7, 9];
  let resultados = notas.map(n => `${n}: ${evaluarRendimiento(n)}`).join("\n");
  salida.textContent = resultados;
}