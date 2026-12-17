// Responsable: @drandose
// Carrusel de destinos destacados de la pantalla Inicio

const pista = document.getElementById("carrusel-pista");
const flechaAnterior = document.getElementById("flecha-anterior");
const flechaSiguiente = document.getElementById("flecha-siguiente");
const puntos = document.querySelectorAll(".carrusel-punto");

// Cada paso mueve una tarjeta: 280 px de ancho + 24 px de separación
const anchoPaso = 304;
const ultimaPosicion = puntos.length - 1;
let posicionActual = 0;

function mostrarPosicion() {
  pista.style.transform = "translateX(-" + (posicionActual * anchoPaso) + "px)";

  for (let i = 0; i < puntos.length; i++) {
    if (i === posicionActual) {
      puntos[i].classList.add("activo");
    } else {
      puntos[i].classList.remove("activo");
    }
  }
}

flechaSiguiente.addEventListener("click", function () {
  if (posicionActual < ultimaPosicion) {
    posicionActual++;
  } else {
    posicionActual = 0;
  }
  mostrarPosicion();
});

flechaAnterior.addEventListener("click", function () {
  if (posicionActual > 0) {
    posicionActual--;
  } else {
    posicionActual = ultimaPosicion;
  }
  mostrarPosicion();
});
