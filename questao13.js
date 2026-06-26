let usuarios = [
  { id: 1, nome: "Wellington", ativo: true  },
  { id: 2, nome: "Ana",        ativo: false },
  { id: 3, nome: "Carlos",     ativo: true  }
];
usuarios.forEach(function(usuario) {
  if (usuario.ativo === true) {
    console.log("Usuário Ativo: " + usuario.nome + " (ID: " + usuario.id + ")");
  }
});
