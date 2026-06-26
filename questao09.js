function saudarUsuario(nome, idioma = "pt") {
  let mensagem = "";
  if (idioma === "pt") {
    mensagem = "Olá, " + nome + "!";
  } else if (idioma === "en") {
    mensagem = "Hello, " + nome + "!";
  } else if (idioma === "es") {
    mensagem = "¡Hola, " + nome + "!";
  }
  return mensagem;
}
console.log(saudarUsuario("Ana"));
console.log(saudarUsuario("Ana", "en"));
console.log(saudarUsuario("Ana", "es"));
