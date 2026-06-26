function contarDivisoresV1(n) {
  let contDivisores = 0;
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
      contDivisores = contDivisores + 1;
    }
  }
  return contDivisores;
}
function contarDivisoresV2(n) {
  let contDivisores = 0;
  let raiz = Math.sqrt(n);
  for (let i = 1; i <= raiz; i++) {
    if (n % i === 0) {
      let j = n / i;
      if (i !== j) {
        contDivisores = contDivisores + 2;
      } else {
        contDivisores = contDivisores + 1;
      }
    }
  }
  return contDivisores;
}
let N = 999999999;
console.time("Versão 1");
let resultadoV1 = contarDivisoresV1(N);
console.log("Quantidade de divisores (V1):", resultadoV1);
console.timeEnd("Versão 1");
console.time("Versão 2");
let resultadoV2 = contarDivisoresV2(N);
console.log("Quantidade de divisores (V2):", resultadoV2);
console.timeEnd("Versão 2");
