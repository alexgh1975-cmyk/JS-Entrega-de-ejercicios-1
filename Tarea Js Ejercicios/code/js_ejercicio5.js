const inputNum1 = document.getElementById("num1");
const inputNum2 = document.getElementById("num2");
const textoResultado = document.getElementById("resultado");

const btnSumar = document.getElementById("btn-sumar");
const btnRestar = document.getElementById("btn-restar");
const btnMultiplicar = document.getElementById("btn-multiplicar");
const btnDividir = document.getElementById("btn-dividir");

function calcular(operacion) {
  const n1 = parseFloat(inputNum1.value);
  const n2 = parseFloat(inputNum2.value);

  // Validación 1: Comprobar si alguno de los campos está vacío o no es un número
  if (isNaN(n1) || isNaN(n2)) {
    textoResultado.textContent = "Error: Por favor, introduce ambos números.";
    textoResultado.style.color = "red";
    return;
  }

  let resultado;

  switch (operacion) {
    case "sumar":
      resultado = n1 + n2;
      break;
    case "restar":
      resultado = n1 - n2;
      break;
    case "multiplicar":
      resultado = n1 * n2;
      break;
    case "dividir":
      if (n2 === 0) {
        textoResultado.textContent = "Error: No se puede dividir por cero.";
        textoResultado.style.color = "red";
        return;
      }
      resultado = n1 / n2;
      break;
  }

  textoResultado.textContent = `Resultado: ${resultado}`;
  textoResultado.style.color = "black";
}

btnSumar.addEventListener("click", () => calcular("sumar"));
btnRestar.addEventListener("click", () => calcular("restar"));
btnMultiplicar.addEventListener("click", () => calcular("multiplicar"));
btnDividir.addEventListener("click", () => calcular("dividir"));
