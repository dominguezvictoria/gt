let frutasYVerduras = [
  {fruta: "banana"},
  {verdura: "apio"},
  {fruta: "manzana"},
  {fruta: "frutilla"},
  {verdura: "zanahoria"},
  {fruta: "kiwi"},
  {fruta: "sandia"},
  {fruta: "melon"},
  {verdura: "repollo"},
  {fruta: "mango"}
];

function filtrarFrutas(lista) {
  let frutas = lista
    .filter(item => item.fruta)
    .map(item => item.fruta);
  return { frutas };
}

function ej3() {
  let salida = document.getElementById("salida");
  salida.textContent = JSON.stringify(filtrarFrutas(frutasYVerduras), null, 2);
}