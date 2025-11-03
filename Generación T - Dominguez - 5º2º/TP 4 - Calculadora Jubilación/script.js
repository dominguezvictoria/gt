function puedeJubilarse(edad, genero) {
  if (genero === "f" && edad >= 60) {
    return "Podés jubilarte (mujeres a partir de los 60 años).";
  } else if (genero === "m" && edad >= 65) {
    return "Podés jubilarte (hombres a partir de los 65 años).";
  } else if (genero === "f") {
    return `Aún no podés jubilarte. Te faltan ${60 - edad} años.`;
  } else if (genero === "m") {
    return `Aún no podés jubilarte. Te faltan ${65 - edad} años.`;
  } else {
    return "⚠️ Seleccioná un género válido.";
  }
}

// PARTE 3 y 4: Recolección de datos y validación
document.getElementById("btnCalcular").addEventListener("click", function() {
  const edad = parseInt(document.getElementById("edad").value);
  const genero = document.getElementById("genero").value;
  const resultadoDiv = document.getElementById("resultado");

  if (!edad || edad < 0 || edad > 120) {
    resultadoDiv.innerHTML = "Ingresá una edad válida.";
    resultadoDiv.style.color = "red";
    return;
  }

  if (!genero) {
    resultadoDiv.innerHTML = "Seleccioná tu género.";
    resultadoDiv.style.color = "red";
    return;
  }

  const mensaje = puedeJubilarse(edad, genero);
  resultadoDiv.innerHTML = mensaje;
  resultadoDiv.style.color = mensaje.includes("¡Puede jubirlarse!") ? "green" : "red";
});