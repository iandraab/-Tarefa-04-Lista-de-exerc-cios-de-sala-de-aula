function calcularPrecoFinal(valorProduto, porcentagemDesconto) {
  let valorDesconto = valorProduto * porcentagemDesconto / 100;
  let precoFinal = valorProduto - valorDesconto;
  return precoFinal;
}
console.log(calcularPrecoFinal(150, 20));
