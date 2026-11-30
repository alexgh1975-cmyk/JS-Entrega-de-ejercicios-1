const inputTarea = document.getElementById("nueva-tarea");
const btnAgregar = document.getElementById("btn-agregar");
const listaTareas = document.getElementById("lista-tareas");
const btnLimpiar = document.getElementById("btn-limpiar");

let tareas = JSON.parse(localStorage.getItem("misTareas")) || [];

function guardarEnLocalStorage() {
  localStorage.setItem("misTareas", JSON.stringify(tareas));
}

function renderizarTareas() {
  listaTareas.innerHTML = "";
  tareas.forEach((tarea, indice) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;

    const span = document.createElement("span");
    span.textContent = " " + tarea.texto;

    if (tarea.completada) {
      span.style.textDecoration = "line-through";
      span.style.color = "gray";
    }

    checkbox.addEventListener("change", () => {
      tareas[indice].completada = checkbox.checked;
      guardarEnLocalStorage();
      renderizarTareas();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    listaTareas.appendChild(li);
  });
}

btnAgregar.addEventListener("click", () => {
  const texto = inputTarea.value.trim();
  if (texto === "") return;

  tareas.push({
    texto: texto,
    completada: false,
  });

  guardarEnLocalStorage();
  renderizarTareas();

  inputTarea.value = "";
  inputTarea.focus();
});

btnLimpiar.addEventListener("click", () => {
  tareas = tareas.filter((tarea) => !tarea.completada);

  guardarEnLocalStorage();
  renderizarTareas();
});

renderizarTareas();
