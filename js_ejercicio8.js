const campoParrafo = document.getElementById("campo-parrafo");
const textoCaracteres = document.getElementById("contador-caracteres");
const textoPalabras = document.getElementById("contador-palabras");

campoParrafo.addEventListener("input", () => {
  const texto = campoParrafo.value;

  const textoSinEspacios = texto.replace(/\s/g, "");
  const numCaracteres = textoSinEspacios.length;

  const textoLimpio = texto;
  let numPalabras = 0;

  if (textoLimpio !== "") {
    const listaPalabras = textoLimpio.split(/\s+/);
    numPalabras = listaPalabras.length;
  }

  textoCaracteres.textContent = `Caracteres: ${numCaracteres}`;
  textoPalabras.textContent = `Palabras: ${numPalabras}`;
});
