function filtrarPares(numeros) {
  let pares = [];
  for (let i = 0; i < numeros.length; i++) {
    let numeroAtual = numeros[i];
    if (numeroAtual % 2 === 0) {
      pares.push(numeroAtual);
    }
  }
  return pares;
}
console.log(filtrarPares([3, 8, 15, 22, 42, 7]));
