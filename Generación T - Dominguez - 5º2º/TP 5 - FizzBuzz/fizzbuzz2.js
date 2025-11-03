function fizzBuzz2(palabra1, palabra2, hastaNum, fizz_num, buzz_num) {
  let resultados = [];

  for (let i = 1; i <= hastaNum; i++) {
    if (i % fizz_num === 0 && i % buzz_num === 0) {
      resultados.push(palabra1 + palabra2);
    } else if (i % fizz_num === 0) {
      resultados.push(palabra1);
    } else if (i % buzz_num === 0) {
      resultados.push(palabra2);
    } else {
      resultados.push(i);
    }
  }

  return resultados.join(', ');
}

let miResultado = fizzBuzz2("Ping", "Pong", 30, 4, 6);
console.log(miResultado);