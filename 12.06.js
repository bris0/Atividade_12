let estudante = prompt("Você é estudante?");
let idade = Number(prompt("Quantos anos você tem?"));

if(estudante === "sim" || idade >= 60 ){
    console.log("Você tem acesso.")
    alert("Você tem acesso.")
}
else{
    console.log("Você não tem acesso.")
    alert("Você não tem acesso.")
}
