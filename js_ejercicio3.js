const campoTexto = document.getElementById("campo-texto");
const btnAgregar = document.getElementById("btn-agregar");
const lista = document.getElementById("lista-elementos");

btnAgregar.addEventListener("click", () => {
  const texto = campoTexto.value.trim();

  if (texto === "") return;

  const nuevoItem = document.createElement("li");
  nuevoItem.textContent = texto + " ";

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";

  btnEliminar.addEventListener("click", () => {
    nuevoItem.remove();
  });

  nuevoItem.appendChild(btnEliminar);
  lista.appendChild(nuevoItem);

  campoTexto.value = "";
  campoTexto.focus();
});
