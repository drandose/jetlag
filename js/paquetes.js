// Responsable: @sergiorodriguezm11-bit
// Datos de los paquetes que se pueden reservar y fotos de Wikipedia.
// Lo usan Reserva y Confirmación de reserva (la web no tiene base de datos).

const paquetes = [
  { nombre: "Escapada a Lisboa", destino: "Lisboa, Portugal", noches: 3, precio: 420, foto: "Belém_Tower" },
  { nombre: "Playas de Bali", destino: "Bali, Indonesia", noches: 9, precio: 1890, foto: "Tanah_Lot" },
  { nombre: "Roma imperial", destino: "Roma, Italia", noches: 4, precio: 640, foto: "Colosseum" },
  { nombre: "Safari en Kenia", destino: "Nairobi, Kenia", noches: 8, precio: 2650, foto: "Maasai_Mara" },
  { nombre: "Nueva York en 5 días", destino: "Nueva York, EE. UU.", noches: 5, precio: 1350, foto: "Times_Square" },
  { nombre: "Riviera Maya", destino: "Cancún, México", noches: 7, precio: 1480, foto: "Tulum" },
  { nombre: "Templos de Kioto", destino: "Kioto, Japón", noches: 8, precio: 2190, foto: "Fushimi_Inari-taisha" },
  { nombre: "Fiordos noruegos", destino: "Bergen, Noruega", noches: 6, precio: 1290, foto: "Geirangerfjord" },
  { nombre: "Fin de semana en París", destino: "París, Francia", noches: 2, precio: 380, foto: "Eiffel_Tower" },
  { nombre: "Islas griegas", destino: "Santorini, Grecia", noches: 6, precio: 1120, foto: "Oia,_Greece" },
  { nombre: "Marrakech y desierto", destino: "Marrakech, Marruecos", noches: 4, precio: 560, foto: "Jemaa_el-Fnaa" },
  { nombre: "Ruta por Andalucía", destino: "Sevilla, España", noches: 5, precio: 490, foto: "Plaza_de_España,_Seville" },
  { nombre: "Islandia y auroras", destino: "Reikiavik, Islandia", noches: 5, precio: 1590, foto: "Jökulsárlón" },
  { nombre: "Praga de cuento", destino: "Praga, Chequia", noches: 3, precio: 450, foto: "Charles_Bridge" },
  { nombre: "Maldivas todo incluido", destino: "Malé, Maldivas", noches: 10, precio: 2980, foto: "Baa_Atoll" },
  { nombre: "Egipto de los faraones", destino: "El Cairo, Egipto", noches: 7, precio: 1190, foto: "Giza_pyramid_complex" },
  { nombre: "Ámsterdam en bici", destino: "Ámsterdam, Países Bajos", noches: 3, precio: 510, foto: "Canals_of_Amsterdam" },
  { nombre: "Costa Rica salvaje", destino: "San José, Costa Rica", noches: 9, precio: 2240, foto: "Arenal_Volcano" }
];

// Los impuestos y tasas son un 10 % del subtotal
const IMPUESTOS = 0.10;

// Lee de la dirección el paquete y los viajeros: reserva.html?id=2&viajeros=3
// Si no vienen (se abre la página sin más), devuelve null y se quedan los textos del diseño
function datosDeLaDireccion() {
  const parametros = new URLSearchParams(window.location.search);
  const id = parametros.get("id");
  const viajeros = Number(parametros.get("viajeros"));
  return {
    id: id,
    paquete: id !== null && paquetes[Number(id)] ? paquetes[Number(id)] : null,
    viajeros: Number.isInteger(viajeros) && viajeros > 0 ? viajeros : 1
  };
}

const formatoEuros = numero => Math.round(numero).toLocaleString("es-ES") + " €";
const textoViajeros = n => n + (n === 1 ? " adulto" : " adultos");

// Fechas de ejemplo: la salida es dentro de 30 días
function textoFechas(noches) {
  const salida = new Date();
  salida.setDate(salida.getDate() + 30);
  const vuelta = new Date(salida);
  vuelta.setDate(vuelta.getDate() + noches);
  const dosCifras = numero => String(numero).padStart(2, "0");
  const formato = fecha => dosCifras(fecha.getDate()) + "/" + dosCifras(fecha.getMonth() + 1);
  return formato(salida) + " – " + formato(vuelta);
}

// Pide a Wikipedia la foto principal de un artículo (foto de Wikimedia Commons, licencia libre).
// Si no hay internet, se queda el recuadro gris de "Imagen".
async function fotoWiki(titulo, ancho) {
  try {
    const url = "https://en.wikipedia.org/w/api.php?format=json&origin=*&action=query" +
      "&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=" + ancho +
      "&titles=" + encodeURIComponent(titulo);
    const paginas = (await (await fetch(url)).json()).query.pages;
    const pagina = Object.values(paginas)[0];
    return pagina.thumbnail ? pagina.thumbnail.source : null;
  } catch (error) {
    console.log("No se ha podido cargar la foto:", error);
    return null;
  }
}
