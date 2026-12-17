// Responsable: @sergiorodriguezm11-bit
// Formulario de reserva: viajeros que se añaden y quitan, validación,
// pasos de arriba (1 Tus datos, 2 Viajeros, 3 Confirmación) que avanzan solos
// y resumen con el viaje elegido (necesita js/paquetes.js antes que este archivo)

const formulario = document.getElementById("formulario-reserva");
const listaViajeros = document.getElementById("lista-viajeros");
const botonAnadir = document.getElementById("anadir-viajero");

const MIN_VIAJEROS = 1;
const MAX_VIAJEROS = 6;

// ---------- Reglas de validación ----------
// Cada función recibe el texto del campo y devuelve el error ("" si está bien)

const regexNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,}$/;
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const regexTelefono = /^\+?[0-9 ]{9,15}$/;
const regexFecha = /^(\d{2})\/(\d{2})\/(\d{4})$/;
const regexDni = /^[0-9]{8}[A-Za-z]$/;
const regexNie = /^[XYZxyz][0-9]{7}[A-Za-z]$/;
const regexPasaporte = /^[A-Za-z0-9]{6,9}$/;

function reglaNombre(valor) {
  if (valor === "") return "Este campo es obligatorio.";
  if (!regexNombre.test(valor)) return "Escribe solo letras.";
  return "";
}

function reglaNombreCompleto(valor) {
  const error = reglaNombre(valor);
  if (error) return error;
  if (valor.split(" ").filter(Boolean).length < 2) return "Escribe nombre y apellidos.";
  return "";
}

function reglaEmail(valor) {
  if (valor === "") return "El email es obligatorio.";
  if (!regexEmail.test(valor)) return "El email no es válido.";
  return "";
}

function reglaTelefono(valor) {
  if (valor === "") return "El teléfono es obligatorio.";
  if (!regexTelefono.test(valor)) return "Escribe un teléfono válido (mínimo 9 cifras).";
  return "";
}

function reglaFecha(valor) {
  if (valor === "") return "La fecha es obligatoria.";
  const partes = valor.match(regexFecha);
  if (!partes) return "Usa el formato dd/mm/aaaa.";

  const dia = Number(partes[1]);
  const mes = Number(partes[2]);
  const anio = Number(partes[3]);
  const fecha = new Date(anio, mes - 1, dia);

  // Si el día no existe (ej. 31/02), Date lo pasa al mes siguiente
  if (fecha.getDate() !== dia || fecha.getMonth() !== mes - 1) return "Esa fecha no existe.";
  if (fecha > new Date() || anio < 1900) return "La fecha de nacimiento no es válida.";
  return "";
}

// Comprueba la letra del DNI o NIE
function letraCorrecta(documento) {
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  const numero = documento.toUpperCase()
    .replace("X", "0").replace("Y", "1").replace("Z", "2")
    .slice(0, 8);
  return letras[Number(numero) % 23] === documento.slice(-1).toUpperCase();
}

function reglaDocumento(valor) {
  if (valor === "") return "El documento es obligatorio.";
  if (regexDni.test(valor) || regexNie.test(valor)) {
    return letraCorrecta(valor) ? "" : "La letra del DNI/NIE no es correcta.";
  }
  if (regexPasaporte.test(valor)) return "";
  return "Escribe un DNI, NIE o pasaporte válido.";
}

// ---------- Mostrar errores ----------

// Cada input lleva en data-regla el nombre de su regla
const reglas = {
  nombre: reglaNombre,
  nombreCompleto: reglaNombreCompleto,
  email: reglaEmail,
  telefono: reglaTelefono,
  fecha: reglaFecha,
  documento: reglaDocumento
};

// Devuelve el error de un input sin enseñarlo
function errorDe(input) {
  return reglas[input.dataset.regla](input.value.trim());
}

// Valida un input y enseña (o quita) su error
function validarCampo(input) {
  const mensaje = errorDe(input);
  const grupo = input.closest(".grupo");
  grupo.querySelector(".error").textContent = mensaje;
  input.closest(".campo").classList.toggle("campo-error", mensaje !== "");
  return mensaje === "";
}

function validarTerminos() {
  const marcado = document.getElementById("terminos").checked;
  document.getElementById("error-terminos").textContent =
    marcado ? "" : "Debes aceptar los términos para continuar.";
  return marcado;
}

// Valida al salir del campo y, si ya tenía error, mientras se escribe
// (así el aviso se quita en cuanto se corrige)
function prepararCampo(input) {
  input.addEventListener("blur", () => validarCampo(input));
  input.addEventListener("input", function () {
    if (input.closest(".campo").classList.contains("campo-error")) validarCampo(input);
    actualizarPasos();
  });
}

// Pone las barras de la fecha mientras se escribe: 01012000 -> 01/01/2000
function prepararFecha(input) {
  input.addEventListener("input", function () {
    let numeros = input.value.replace(/\D/g, "").slice(0, 8);
    if (numeros.length > 4) {
      numeros = numeros.slice(0, 2) + "/" + numeros.slice(2, 4) + "/" + numeros.slice(4);
    } else if (numeros.length > 2) {
      numeros = numeros.slice(0, 2) + "/" + numeros.slice(2);
    }
    input.value = numeros;
  });
}

// ---------- Viajeros ----------

function crearCampo(etiqueta, regla, placeholder) {
  return `
    <div class="grupo">
      <label class="campo">
        <span class="campo-etiqueta">${etiqueta}</span>
        <input type="text" data-regla="${regla}" placeholder="${placeholder}"${regla === "fecha" ? ' maxlength="10" inputmode="numeric"' : ""}>
      </label>
      <p class="error"></p>
    </div>`;
}

function anadirViajero() {
  if (listaViajeros.children.length >= MAX_VIAJEROS) return;

  const viajero = document.createElement("div");
  viajero.className = "viajero";
  viajero.innerHTML = `
    <div class="viajero-cabecera">
      <p class="subtitulo">Viajero</p>
      <button type="button" class="boton-quitar">Quitar</button>
    </div>
    <div class="fila">
      ${crearCampo("NOMBRE COMPLETO", "nombreCompleto", "Nombre y apellidos")}
      ${crearCampo("FECHA DE NACIMIENTO", "fecha", "dd/mm/aaaa")}
      ${crearCampo("DNI / PASAPORTE", "documento", "Nº documento")}
    </div>`;

  viajero.querySelectorAll("input").forEach(prepararCampo);
  prepararFecha(viajero.querySelector('[data-regla="fecha"]'));
  viajero.querySelector(".boton-quitar").addEventListener("click", function () {
    viajero.remove();
    actualizarViajeros();
  });

  listaViajeros.appendChild(viajero);
  actualizarViajeros();
}

// ---------- Viaje que se está reservando ----------
// La ficha del paquete nos manda cuál es y cuántos viajeros: reserva.html?id=2&viajeros=3
// (los datos están en js/paquetes.js)
const reserva = datosDeLaDireccion();

function pintarPaquete() {
  const paquete = reserva.paquete;
  if (!paquete) return;

  const enlaceFicha = "ficha-paquete.html?id=" + reserva.id;
  document.getElementById("migas-paquete").textContent = paquete.nombre;
  document.getElementById("migas-paquete").href = enlaceFicha;
  document.getElementById("volver").href = enlaceFicha;
  document.getElementById("resumen-titulo").textContent = paquete.nombre;
  document.getElementById("resumen-destino").textContent = paquete.destino;
  document.getElementById("resumen-fechas").textContent = textoFechas(paquete.noches);
  document.getElementById("resumen-noches").textContent = paquete.noches;

  const imagen = document.getElementById("resumen-imagen");
  fotoWiki(paquete.foto, 800).then(function (url) {
    if (!url) return;
    imagen.style.backgroundImage = `url("${url}")`;
    imagen.classList.add("con-foto");
  });
}

// Precio = precio por persona × viajeros, más impuestos
function pintarPrecios(viajeros) {
  if (!reserva.paquete) return;
  const subtotal = reserva.paquete.precio * viajeros;
  const impuestos = subtotal * IMPUESTOS;
  document.getElementById("resumen-subtotal").textContent = formatoEuros(subtotal);
  document.getElementById("resumen-impuestos").textContent = formatoEuros(impuestos);
  document.getElementById("resumen-total").textContent = formatoEuros(subtotal + impuestos);
}

// Renumera, activa o desactiva los botones y cambia el resumen
function actualizarViajeros() {
  const viajeros = listaViajeros.querySelectorAll(".viajero");
  const total = viajeros.length;

  viajeros.forEach(function (viajero, i) {
    viajero.querySelector(".subtitulo").textContent = "Viajero " + (i + 1);
    // No se puede quitar si solo queda uno
    viajero.querySelector(".boton-quitar").hidden = total <= MIN_VIAJEROS;
  });

  botonAnadir.disabled = total >= MAX_VIAJEROS;
  botonAnadir.lastChild.textContent = total >= MAX_VIAJEROS
    ? " Máximo " + MAX_VIAJEROS + " viajeros"
    : " Añadir viajero";

  document.getElementById("resumen-viajeros").textContent = textoViajeros(total);
  pintarPrecios(total);

  actualizarPasos();
}

botonAnadir.addEventListener("click", function () {
  anadirViajero();
  // Pone el cursor en el nombre del viajero nuevo
  listaViajeros.lastElementChild.querySelector("input").focus();
});

// ---------- Pasos de arriba ----------

const camposContacto = document.querySelectorAll("#nombre, #apellidos, #email, #telefono");

function todosBien(inputs) {
  return Array.from(inputs).every(input => errorDe(input) === "");
}

function marcarPaso(numero, estado) {
  const paso = document.getElementById("paso-" + numero);
  const circulo = paso.querySelector(".paso-numero");
  paso.classList.toggle("paso-activo", estado === "activo");
  paso.classList.toggle("paso-hecho", estado === "hecho");
  circulo.textContent = estado === "hecho" ? "✓" : numero;
}

function actualizarPasos() {
  const contactoBien = todosBien(camposContacto);
  const viajerosBien = contactoBien && todosBien(listaViajeros.querySelectorAll("input"));

  marcarPaso(1, contactoBien ? "hecho" : "activo");
  marcarPaso(2, viajerosBien ? "hecho" : (contactoBien ? "activo" : ""));
  marcarPaso(3, viajerosBien ? "activo" : "");

  document.getElementById("linea-1").classList.toggle("paso-linea-hecha", contactoBien);
  document.getElementById("linea-2").classList.toggle("paso-linea-hecha", viajerosBien);
}

// ---------- Arranque ----------

camposContacto.forEach(prepararCampo);
document.getElementById("terminos").addEventListener("change", validarTerminos);

// Empieza con los viajeros elegidos en la ficha (1 si no viene ninguno)
pintarPaquete();
for (let i = 0; i < Math.min(reserva.viajeros, MAX_VIAJEROS); i++) {
  anadirViajero();
}

// Al enviar se valida todo
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let todoCorrecto = true;
  formulario.querySelectorAll("input[data-regla]").forEach(function (input) {
    if (!validarCampo(input)) todoCorrecto = false;
  });
  if (!validarTerminos()) todoCorrecto = false;

  if (todoCorrecto) {
    // Los datos no se guardan: solo pasamos a la confirmación
    // el número de viajeros en la dirección (?viajeros=3)
    const total = listaViajeros.querySelectorAll(".viajero").length;
    const paquete = reserva.paquete ? "id=" + reserva.id + "&" : "";
    window.location.href = "confirmacion-reserva.html?" + paquete + "viajeros=" + total;
  } else {
    const primerError = formulario.querySelector(".campo-error input, #terminos:not(:checked)");
    if (primerError) primerError.focus();
  }
});
