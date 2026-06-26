class ContaBancaria {
  constructor(titular) {
    this.titular = titular;
    this.saldo   = 0;
  }
  depositar(valor) {
    this.saldo = this.saldo + valor;
    console.log("Depósito de R$ " + valor + " realizado. Saldo atual: R$ " + this.saldo);
  }
  sacar(valor) {
    if (valor > this.saldo) {
      console.log("Saldo insuficiente para o saque de R$ " + valor);
    } else {
      this.saldo = this.saldo - valor;
      console.log("Saque de R$ " + valor + " realizado. Saldo atual: R$ " + this.saldo);
    }
  }
}
const minhaConta = new ContaBancaria("Prof. Wellington");
minhaConta.depositar(100);
minhaConta.sacar(150);
minhaConta.sacar(40);
