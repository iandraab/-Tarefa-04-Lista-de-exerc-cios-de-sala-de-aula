function verificarAcesso(senhaDigitada, senhaCadastrada) {
  let senhaDigitadaLimpa = senhaDigitada.trim();
  let senhaCadastradaLimpa = senhaCadastrada.trim();
  let senhaDigitadaMinuscula = senhaDigitadaLimpa.toLowerCase();
  let senhaCadastradaMinuscula = senhaCadastradaLimpa.toLowerCase();
  if (senhaDigitadaMinuscula === senhaCadastradaMinuscula) {
    return true;
  } else {
    return false;
  }
}
console.log(verificarAcesso(" Secreta123 ", "secreta123"));
console.log(verificarAcesso("errada", "secreta123"));
