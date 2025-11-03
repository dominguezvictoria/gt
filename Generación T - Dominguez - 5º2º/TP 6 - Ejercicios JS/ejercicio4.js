function dispenserGaseosas(unidades, gaseosas) {
  let gaseosasEnStock = {};
  for (let i = 0; i < gaseosas.length; i++) {
    gaseosasEnStock[gaseosas[i]] = unidades[i];
  }
  return gaseosasEnStock;
}

function ej4() {
  let unidades = [1, 2, 3, 4];
  let gaseosas = ["cocacola", "sprite", "fanta", "seven up"];
  let stock = dispenserGaseosas(unidades, gaseosas);

  let pedido = "fanta";
  let salida = document.getElementById("salida");
  salida.textContent = stock[pedido]
    ? `Hay ${stock[pedido]} unidades de ${pedido}`
    : `No hay ${pedido} en stock`;
}