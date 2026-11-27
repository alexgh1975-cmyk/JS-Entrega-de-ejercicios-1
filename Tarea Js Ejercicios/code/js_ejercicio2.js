const boton = document.getElementById("btn-contador");
const textoClics = document.getElementById("texto-clics");

let contador = 0;

boton.addEventListener("click", () => {
  contador++;
  textoClics.textContent = `Clics: ${contador}`;
});
