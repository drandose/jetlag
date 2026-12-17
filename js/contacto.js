// Responsable: @sergiorodriguezm11-bit
// Validación del formulario de contacto y preguntas frecuentes

const formulario = document.getElementById("formulario-contacto");
const mensajeEnviado = document.getElementById("mensaje-enviado");

// Expresiones regulares
const regexNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,}$/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const regexTelefono = /^\+?[0-9 ]{9,15}$/;

// Muestra u oculta el error de un campo
function ponerError(id, mensaje) {
  const input = document.getElementById(id);
  const error = document.getElementById("error-" + id);
  error.textContent = mensaje;

  const caja = input.closest(".campo");
  if (caja) {
    caja.classList.toggle("campo-error", mensaje !== "");
  }
  return mensaje === "";
}

function validarNombre() {
  const valor = document.getElementById("nombre").value.trim();
  if (valor === "") return ponerError("nombre", "El nombre es obligatorio.");
  if (!regexNombre.test(valor)) return ponerError("nombre", "Escribe solo letras.");
  return ponerError("nombre", "");
}

function validarEmail() {
  const valor = document.getElementById("email").value.trim();
  if (valor === "") return ponerError("email", "El email es obligatorio.");
  if (!regexEmail.test(valor)) return ponerError("email", "El email no es válido.");
  return ponerError("email", "");
}

// El teléfono es opcional, pero si se escribe tiene que ser válido
function validarTelefono() {
  const valor = document.getElementById("telefono").value.trim();
  if (valor !== "" && !regexTelefono.test(valor)) {
    return ponerError("telefono", "Escribe un teléfono válido (mínimo 9 cifras).");
  }
  return ponerError("telefono", "");
}

function validarAsunto() {
  const valor = document.getElementById("asunto").value;
  return ponerError("asunto", valor === "" ? "Elige un asunto." : "");
}

function validarMensaje() {
  const valor = document.getElementById("mensaje").value.trim();
  if (valor === "") return ponerError("mensaje", "Escribe tu mensaje.");
  if (valor.length < 10) return ponerError("mensaje", "El mensaje debe tener al menos 10 caracteres.");
  return ponerError("mensaje", "");
}

function validarPrivacidad() {
  const marcado = document.getElementById("privacidad").checked;
  return ponerError("privacidad", marcado ? "" : "Debes aceptar la política de privacidad.");
}

// Validación de cada campo: al salir de él, y mientras se escribe
// si ya tenía un error (así el aviso se quita en cuanto se corrige)
function validarAlEscribir(id, validar) {
  const input = document.getElementById(id);
  input.addEventListener("blur", validar);
  input.addEventListener("input", function () {
    if (input.closest(".campo").classList.contains("campo-error")) validar();
  });
}

validarAlEscribir("nombre", validarNombre);
validarAlEscribir("email", validarEmail);
validarAlEscribir("telefono", validarTelefono);
validarAlEscribir("mensaje", validarMensaje);
// El desplegable se ve gris mientras pone "Selecciona"
const asunto = document.getElementById("asunto");
function colorAsunto() {
  asunto.classList.toggle("sin-elegir", asunto.value === "");
}
colorAsunto();
asunto.addEventListener("change", function () {
  colorAsunto();
  validarAsunto();
});
document.getElementById("privacidad").addEventListener("change", validarPrivacidad);

// Al enviar se valida todo
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  mensajeEnviado.hidden = true;

  // Se llaman todas para que salgan todos los errores a la vez
  const resultados = [
    validarNombre(),
    validarEmail(),
    validarTelefono(),
    validarAsunto(),
    validarMensaje(),
    validarPrivacidad()
  ];

  if (resultados.every(Boolean)) {
    // Los datos no se guardan: solo avisamos y vaciamos el formulario
    formulario.reset();
    colorAsunto();
    mensajeEnviado.hidden = false;
  }
});

// Preguntas frecuentes: abrir y cerrar cada respuesta
document.querySelectorAll(".faq-pregunta").forEach(function (boton) {
  boton.addEventListener("click", function () {
    const respuesta = boton.nextElementSibling;
    const abierta = boton.getAttribute("aria-expanded") === "true";

    boton.setAttribute("aria-expanded", String(!abierta));
    respuesta.hidden = abierta;
    boton.querySelector(".faq-icono").textContent = abierta ? "+" : "−";
  });
});
