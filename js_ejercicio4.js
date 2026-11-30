const buscador = document.getElementById("buscador");
const elementosLista = document.querySelectorAll("#lista-animales li");

buscador.addEventListener("input", () => {
  const textoBuscado = buscador.value;

  elementosLista.forEach((item) => {
    const textoItem = item.textContent;

    if (textoItem.includes(textoBuscado)) {
      item.style.display = "";
    } else {
      item.style.display = "none";
    }
  });
});
