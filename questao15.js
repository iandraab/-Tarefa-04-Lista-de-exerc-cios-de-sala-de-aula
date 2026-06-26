class Carro {
  constructor(marca, modelo, ano) {
    this.marca  = marca;
    this.modelo = modelo;
    this.ano    = ano;
  }
  obterDescricao() {
    let descricao = "Este carro é um " + this.marca + " " + this.modelo + " ano " + this.ano;
    return descricao;
  }
}
const meuCarro   = new Carro("Toyota",    "Corolla", 2024);
const outroCarro = new Carro("Chevrolet", "Onix",    2023);
console.log(meuCarro.obterDescricao());
console.log(outroCarro.obterDescricao());
