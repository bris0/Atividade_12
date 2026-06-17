let salario = Number(prompt("Qual seu salário bruto?"));
let parcela = Number(prompt("Qual o valor da parcela?"));

const limite = salario * 0.30;

if (parcela <= limite) {
    console.log("Crédito Aprovado");
    alert("Crédito Aprovado");

    
} else {
    console.log("Crédito Recusado");
    alert("Crédito Recusado");
}
  