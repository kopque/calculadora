document.getElementById("calcForm").addEventListener("submit", function(e){

e.preventDefault();

let num1 = Number(document.getElementById("num1").value);
let num2 = Number(document.getElementById("num2").value);
let calculo = document.getElementById("calculo").value;

let resultado;

switch(calculo){

case "soma":
resultado = num1 + num2;
break;

case "sub":
resultado = num1 - num2;
break;

case "mult":
resultado = num1 * num2;
break;

case "div":
if(num2 === 0){
resultado = "Erro: divisão por zero";
}else{
resultado = num1 / num2;
}
break;

}

document.getElementById("resultado").innerText = ">> RESULTADO: " + resultado;

});