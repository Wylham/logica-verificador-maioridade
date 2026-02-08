// boas vindas
alert("Boas vindas ao nosso site!");

// variáveis
let nome = "Lua";
let idade = 25;
let numeroDeVendas = 50;
let saldoDisponivel = 1000;
let mensagemDeErro = "Erro! Preencha todos os campos";
alert(mensagemDeErro);

// interação com usuário
let nomeUsuario = prompt("Qual seu nome de usuário?");
let idadeUsuario = prompt("Qual sua idade?");

// condição
if (idadeUsuario >= 18) {
  alert("Pode tirar a habilitação!");
} else {
  alert("Você não tem idade minima para se habilitar!");
}
