// calculadora.js - Versão com valores fixos
 let numero1 = 10;
 let numero2 = 5;
 let operador = "+"; // Pode ser "+", "-", "*", "/"
 let resultado;
 if (operador === "+") {
    resultado = numero1 + numero2;
 } else if (operador === "-") {
    resultado = numero1 - numero2;
 } else if (operador === "*") {
    resultado = numero1 * numero2;
 } else if (operador === "/") {
    if (numero2 !== 0) {
        resultado = numero1 / numero2;
    } else {
        resultado = "Erro: divisão por zero não é permitida.";
    }
 } else {
    resultado = "Operador inválido.";
 }
 console.log("Resultado:", resultado);
const saudacao = "ola";

