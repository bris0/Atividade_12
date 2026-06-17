let number1 = Number(prompt("Digite o primeiro número: "));
let number2 = Number(prompt("Digite o segundo número:"))
  
  if (number1 > number2 ) {
    console.log(`O número ${number1} é maior que o número ${number2}.`);
    alert(`O número ${number1} é maior que o número ${number2}.`);

      
  } else if (number1 === number2) {
    console.log("Os números são iguais");
    alert("Os números são iguais");
}
  else{
    console.log(`O número ${number2} é maior que o número ${number1}.` );
    alert(`O número ${number2} é maior que o número ${number1}.` ) ;
  }