const pantallaTiempo = document.getElementById("temporizador");
const btnIniciar = document.getElementById("btn-iniciar");
const btnPausar = document.getElementById("btn-pausar");
const btnReiniciar = document.getElementById("btn-reiniciar");

let segundosTotales = 0;
let intervalo = null;

function actualizarPantalla() {
  const horas = Math.floor(segundosTotales / 3600);
  const minutos = Math.floor((segundosTotales % 3600) / 60);
  const segundos = segundosTotales % 60;

  const horasTexto = String(horas).padStart(2, "0");
  const minutosTexto = String(minutos).padStart(2, "0");
  const segundosTexto = String(segundos).padStart(2, "0");

  pantallaTiempo.textContent = `${horasTexto}:${minutosTexto}:${segundosTexto}`;
}

btnIniciar.addEventListener("click", () => {
  if (intervalo !== null) return;

  intervalo = setInterval(() => {
    segundosTotales++;
    actualizarPantalla();
  }, 1000); // 1000 milisegundos = 1 segundo
});

btnPausar.addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
});

btnReiniciar.addEventListener("click", () => {
  clearInterval(intervalo);
  intervalo = null;
  segundosTotales = 0;
  actualizarPantalla();
});
