let produto = {
  nome: "Teclado Mecânico",
  preco: 250,
  emEstoque: true,
  calcularTotalEstoque: function(quantidadeDesejada) {
    let total = this.preco * quantidadeDesejada;
    return total;
  }
};
let quantidade = 3;
let totalCalculado = produto.calcularTotalEstoque(quantidade);
console.log(`O valor para ${quantidade} unidades de ${produto.nome} é R$ ${totalCalculado}`);
