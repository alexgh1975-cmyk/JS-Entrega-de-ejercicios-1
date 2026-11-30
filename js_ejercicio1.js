// //1. Cambiador de Color de Fondo
// Objetivo del ejercicio: Practicar eventos en JavaScript y manipulación de estilos del DOM.
//
//Ejercicio: Crea una página web con un botón que diga "Cambiar color". Cada vez que el usuario
//  haga clic en el botón, el color de fondo de la página debe cambiar a un color
// aleatorio.

const boton = document.getElementById("btn-color");

function generarColorAleatorio() {
  const caracteres = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    const indiceAleatorio = Math.floor(Math.random() * 16);
    color += caracteres[indiceAleatorio];
  }

  return color;
}

boton.addEventListener("click", () => {
  const nuevoColor = generarColorAleatorio();
  document.body.style.backgroundColor = nuevoColor;
});
