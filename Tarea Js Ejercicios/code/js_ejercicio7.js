const inputLongitud = document.getElementById("longitud");
const btnGenerar = document.getElementById("btn-generar");
const textoResultado = document.getElementById("resultado");

const caracteres =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

btnGenerar.addEventListener("click", () => {
  const longitud = parseInt(inputLongitud.value);

  if (isNaN(longitud) || longitud < 4) {
    textoResultado.textContent =
      "Error: La longitud debe ser mayor o igual a 4.";
    textoResultado.style.color = "red";
    return;
  }

  let contrasena = "";

  for (let i = 0; i < longitud; i++) {
    const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
    contrasena += caracteres[indiceAleatorio];
  }

  textoResultado.textContent = `Contraseña generada: ${contrasena}`;
  textoResultado.style.color = "black";
});
