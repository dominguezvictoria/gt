function agregarNacimiento(personas) {
  const añoActual = new Date().getFullYear();
  return personas.map(p => ({
    ...p,
    nacimiento: añoActual - p.edad
  }));
}

function ej5() {
  let personas = [
    { nombre: "Juan", edad: 19 },
    { nombre: "Mario", edad: 22 }
  ];
  let salida = document.getElementById("salida");
  salida.textContent = JSON.stringify(agregarNacimiento(personas), null, 2);
}