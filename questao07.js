function gerarCracha(nome, departamento, id) {
  let nomeMaiusculo = nome.toUpperCase();
  let textoCracha = `[${id}] - ${nomeMaiusculo}: ${departamento}`;
  return textoCracha;
}
console.log(gerarCracha("Carlos", "TI", 404));
