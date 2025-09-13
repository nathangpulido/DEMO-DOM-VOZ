"use strict";
console.log("Iniciando app.js");

const titulo = document.getElementById("titulo");
const mensagem = document.getElementById("mensagem");
const input = document.getElementById("texto");
const contadorSpan = document.getElementById("contador");

const btnFalar = document.getElementById("btnFalar");
const btnTitulo = document.getElementById("btnTitulo");
const btnContador = document.getElementById("btnContador");
let contador = 0;

console.log(`Elementos capturados`, {
  titulo: !!titulo,
  mensagem: !!mensagem,
  input: !!input,
  contador: !!contador,
  btnFalar: !!btnFalar,
  btnTitulo: !!btnTitulo,
  btnContador: !!btnContador,
});

function falar(texto = "Gentileza anexar algo") {
  let conversa = new SpeechSynthesisUtterance(texto);
  speechSynthesis.speak(conversa);
}

btnFalar.addEventListener("click", () => {
  console.log("Clicou no botao de fala");
  const txt = input.value.trim();
  //falar(txt);
});

btnContador.addEventListener("click", () => {
  console.log("Clicou no botao de Contador");
  contador++;
  contadorSpan.textContent = String(contador);
  console.log(contador);
  if (contador % 5 === 0) {
    falar(`Voce clicou $(contador)`);
  }
});

btnTitulo.addEventListener("click", () => {
  console.log("Clicou no botao de Titulo");
  titulo.textContent = input.value.trim();
  //falar("Titulo");
});
