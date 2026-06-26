let carrinho = ["Maçã", "Pão", "Leite", "Café"];
carrinho.forEach(function(item, index) {
  let numeroProduto = index + 1;
  console.log("Produto " + numeroProduto + ": " + item);
});
