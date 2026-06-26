function calcularMediaTurma(listaAlunos) {
  let soma = 0;
  for (let i = 0; i < listaAlunos.length; i++) {
    let alunoAtual = listaAlunos[i];
    soma = soma + alunoAtual.nota;
  }
  let media = soma / listaAlunos.length;
  return media.toFixed(1);
}
let alunos = [
  { nome: "Tiago",   nota: 8.5 },
  { nome: "Beatriz", nota: 9.0 },
  { nome: "Lucas",   nota: 6.5 }
];
console.log(calcularMediaTurma(alunos));
