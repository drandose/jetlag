// Responsable: @sergiorodriguezm11-bit
// Muestra en el resumen el viaje reservado (necesita js/paquetes.js antes que este archivo)

// La reserva nos manda el paquete y los viajeros: confirmacion-reserva.html?id=2&viajeros=3
const reserva = datosDeLaDireccion();

document.getElementById("resumen-viajeros").textContent = textoViajeros(reserva.viajeros);

// Número de reserva inventado de 6 cifras
document.getElementById("numero-reserva").textContent =
  String(Math.floor(100000 + Math.random() * 900000));

const paquete = reserva.paquete;
if (paquete) {
  const subtotal = paquete.precio * reserva.viajeros;

  document.getElementById("resumen-paquete").textContent = paquete.nombre;
  document.getElementById("resumen-destino").textContent = paquete.destino;
  document.getElementById("resumen-fechas").textContent = textoFechas(paquete.noches);
  document.getElementById("resumen-total").textContent = formatoEuros(subtotal * (1 + IMPUESTOS));

  fotoWiki(paquete.foto, 900).then(function (url) {
    if (!url) return;
    const imagen = document.getElementById("resumen-imagen");
    imagen.style.backgroundImage = `url("${url}")`;
    imagen.hidden = false;
  });
}
