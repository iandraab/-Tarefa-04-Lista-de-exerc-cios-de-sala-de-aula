function formatarNome(nomeBaguncado) {
  let primeiraLetra = nomeBaguncado.charAt(0).toUpperCase();
  let restante = nomeBaguncado.slice(1).toLowerCase();
  let nomeFormatado = primeiraLetra + restante;
  return nomeFormatado;
}
console.log(formatarNome("mArIA"));
