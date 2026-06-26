function inverterArray(lista) {
  let metade = Math.floor(lista.length / 2);
  for (let i = 0; i < metade; i++) {
    let posicaoFinal = lista.length - 1 - i;
    let temp = lista[i];
    lista[i] = lista[posicaoFinal];
    lista[posicaoFinal] = temp;
  }
  return lista;
}
console.log(inverterArray([10, 20, 30, 40]));
