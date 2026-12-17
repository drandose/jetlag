/* Responsable: @Tonyjcob */
// Página Explorar viajes: listado, filtros, paginación y fotos

// Paquetes de ejemplo (la web no tiene base de datos)
// precioAntes: el viaje está en oferta (precio es el rebajado)
// actividades: true → paquete completo (vuelo + hotel + actividades)
const paquetes = [
  { nombre: "Escapada a Lisboa", destino: "Lisboa, Portugal", tipo: "ciudad", noches: 3, precio: 420, valoracion: 4.7, foto: "Belém_Tower", precioAntes: 520 },
  { nombre: "Playas de Bali", destino: "Bali, Indonesia", tipo: "playa", noches: 9, precio: 1890, valoracion: 4.9, foto: "Tanah_Lot", actividades: true },
  { nombre: "Roma imperial", destino: "Roma, Italia", tipo: "cultural", noches: 4, precio: 640, valoracion: 4.8, foto: "Colosseum", actividades: true },
  { nombre: "Safari en Kenia", destino: "Nairobi, Kenia", tipo: "aventura", noches: 8, precio: 2650, valoracion: 4.9, foto: "Maasai_Mara", actividades: true },
  { nombre: "Nueva York en 5 días", destino: "Nueva York, EE. UU.", tipo: "ciudad", noches: 5, precio: 1350, valoracion: 4.6, foto: "Times_Square", precioAntes: 1590 },
  { nombre: "Riviera Maya", destino: "Cancún, México", tipo: "playa", noches: 7, precio: 1480, valoracion: 4.5, foto: "Tulum" },
  { nombre: "Templos de Kioto", destino: "Kioto, Japón", tipo: "cultural", noches: 8, precio: 2190, valoracion: 4.9, foto: "Fushimi_Inari-taisha", actividades: true },
  { nombre: "Fiordos noruegos", destino: "Bergen, Noruega", tipo: "aventura", noches: 6, precio: 1290, valoracion: 4.7, foto: "Geirangerfjord", actividades: true },
  { nombre: "Fin de semana en París", destino: "París, Francia", tipo: "ciudad", noches: 2, precio: 380, valoracion: 4.4, foto: "Eiffel_Tower", precioAntes: 450 },
  { nombre: "Islas griegas", destino: "Santorini, Grecia", tipo: "playa", noches: 6, precio: 1120, valoracion: 4.8, foto: "Oia,_Greece" },
  { nombre: "Marrakech y desierto", destino: "Marrakech, Marruecos", tipo: "aventura", noches: 4, precio: 560, valoracion: 4.3, foto: "Jemaa_el-Fnaa", precioAntes: 690 },
  { nombre: "Ruta por Andalucía", destino: "Sevilla, España", tipo: "cultural", noches: 5, precio: 490, valoracion: 4.6, foto: "Plaza_de_España,_Seville" },
  { nombre: "Islandia y auroras", destino: "Reikiavik, Islandia", tipo: "aventura", noches: 5, precio: 1590, valoracion: 4.8, foto: "Jökulsárlón", actividades: true },
  { nombre: "Praga de cuento", destino: "Praga, Chequia", tipo: "ciudad", noches: 3, precio: 450, valoracion: 3.9, foto: "Charles_Bridge", precioAntes: 540 },
  { nombre: "Maldivas todo incluido", destino: "Malé, Maldivas", tipo: "playa", noches: 10, precio: 2980, valoracion: 5.0, foto: "Baa_Atoll", actividades: true },
  { nombre: "Egipto de los faraones", destino: "El Cairo, Egipto", tipo: "cultural", noches: 7, precio: 1190, valoracion: 4.5, foto: "Giza_pyramid_complex", precioAntes: 1390, actividades: true },
  { nombre: "Ámsterdam en bici", destino: "Ámsterdam, Países Bajos", tipo: "ciudad", noches: 3, precio: 510, valoracion: 4.2, foto: "Canals_of_Amsterdam" },
  { nombre: "Costa Rica salvaje", destino: "San José, Costa Rica", tipo: "aventura", noches: 9, precio: 2240, valoracion: 4.7, foto: "Arenal_Volcano", actividades: true }
];

// Cada paquete guarda su posición para enlazar a su ficha (ficha-paquete.html?id=0)
paquetes.forEach((p, i) => p.id = i);

// ---------- Ofertas y paquetes (parámetro "tipo" de la URL) ----------
// explorar-viajes.html                → todos los viajes
// explorar-viajes.html?tipo=ofertas   → solo los viajes con precio rebajado
// explorar-viajes.html?tipo=paquetes  → solo los paquetes completos
// Con un valor desconocido también se ven todos.

// Valor del parámetro → categoría que buscamos en data-tipo y título de la página
const CATEGORIAS = {
  ofertas: { categoria: "oferta", titulo: "Ofertas" },
  paquetes: { categoria: "paquete", titulo: "Paquetes" }
};
const TITULO_TODOS = "Explorar viajes";

// Categorías de un viaje: ["oferta"], ["paquete"], las dos o ninguna
function categoriasDe(p) {
  const categorias = [];
  if (p.precioAntes) categorias.push("oferta");
  if (p.actividades) categorias.push("paquete");
  return categorias;
}

// ¿Se muestra el viaje con la categoría elegida?
// - Ofertas: solo los viajes en oferta que no son paquete completo
// - Paquetes: todos los paquetes completos, también los que están rebajados
function coincideCategoria(p, categoria) {
  const categorias = categoriasDe(p);
  if (categoria === "") return true;
  if (categoria === "oferta") return categorias.includes("oferta") && !categorias.includes("paquete");
  return categorias.includes(categoria);
}

// Lee "tipo" de la URL; si no está o no es válido devuelve "" (todos)
function tipoDeLaUrl() {
  const tipo = new URLSearchParams(window.location.search).get("tipo");
  return CATEGORIAS.hasOwnProperty(tipo) ? tipo : "";
}

// Opción marcada en la barra lateral: "", "ofertas" o "paquetes"
function tipoElegido() {
  const marcada = document.querySelector('input[name="categoria"]:checked');
  return marcada ? marcada.value : "";
}

// Cambia el título de la cabecera, las migas y la pestaña del navegador
function pintarTitulo(tipo) {
  const titulo = tipo ? CATEGORIAS[tipo].titulo : TITULO_TODOS;
  document.getElementById("titulo-pagina").textContent = titulo;
  document.getElementById("migas-actual").textContent = titulo;
  document.title = titulo + " | Jetlag";

  // Marca en el menú de la cabecera la sección actual: Destinos, Ofertas o Paquetes
  const enlace = tipo ? "explorar-viajes.html?tipo=" + tipo : "explorar-viajes.html";
  document.querySelectorAll(".cabecera .menu a").forEach(function (a) {
    const esActual = a.getAttribute("href") === enlace;
    a.classList.toggle("actual", esActual);
    if (esActual) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

// Al abrir la página: marca en la barra lateral la opción que viene en la URL
function aplicarTipoDeLaUrl() {
  const tipo = tipoDeLaUrl();
  const opcion = document.querySelector(`input[name="categoria"][value="${tipo}"]`);
  if (opcion) opcion.checked = true;
  pintarTitulo(tipo);
}

// Si se cambia la opción a mano, se actualiza la URL sin recargar (así se puede compartir el enlace)
function guardarTipoEnLaUrl(tipo) {
  const url = new URL(window.location.href);
  if (tipo) url.searchParams.set("tipo", tipo);
  else url.searchParams.delete("tipo");
  history.replaceState(null, "", url);
}

const POR_PAGINA = 9;
let paginaActual = 1;

const formatoEuros = numero => numero.toLocaleString("es-ES") + " €";
const marcados = nombre =>
  Array.from(document.querySelectorAll(`input[name="${nombre}"]:checked`)).map(c => c.value);

function duracionDe(noches) {
  if (noches <= 3) return "corta";
  if (noches <= 7) return "media";
  return "larga";
}

// Quita tildes y pasa a minúsculas para comparar textos
const normalizar = texto => texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

function paquetesFiltrados() {
  const destino = normalizar(document.getElementById("filtro-destino").value.trim());
  const precioMax = Number(document.getElementById("filtro-precio").value);
  const tipos = marcados("tipo");
  const duraciones = marcados("duracion");
  const valoracionMin = Number(marcados("valoracion")[0] || 0);
  const tipoViaje = tipoElegido();
  const categoria = tipoViaje ? CATEGORIAS[tipoViaje].categoria : "";

  const lista = paquetes.filter(p =>
    (destino === "" || normalizar(p.destino + " " + p.nombre).includes(destino)) &&
    p.precio <= precioMax &&
    (tipos.length === 0 || tipos.includes(p.tipo)) &&
    (duraciones.length === 0 || duraciones.includes(duracionDe(p.noches))) &&
    p.valoracion >= valoracionMin &&
    coincideCategoria(p, categoria)
  );

  const orden = document.getElementById("ordenar").value;
  if (orden === "precio-asc") lista.sort((a, b) => a.precio - b.precio);
  if (orden === "precio-desc") lista.sort((a, b) => b.precio - a.precio);
  if (orden === "valoracion") lista.sort((a, b) => b.valoracion - a.valoracion);
  return lista;
}

function tarjeta(p) {
  // data-tipo marca la tarjeta: "oferta", "paquete", "oferta paquete" o nada
  const categorias = categoriasDe(p);
  const dataTipo = categorias.length ? ` data-tipo="${categorias.join(" ")}"` : "";
  const etiqueta = p.precioAntes ? `<span class="tarjeta-etiqueta">Oferta</span>` : "";
  const precioAntes = p.precioAntes ? `<span class="tarjeta-precio-antes">${formatoEuros(p.precioAntes)}</span>` : "";
  const incluye = p.actividades ? "Vuelo + hotel + actividades" : "Vuelo + hotel";

  return `
    <a href="ficha-paquete.html?id=${p.id}" class="tarjeta-paquete"${dataTipo}>
      ${etiqueta}
      <div class="tarjeta-imagen" data-foto="${p.foto}">Imagen</div>
      <div class="tarjeta-contenido">
        <p class="tarjeta-meta">★ ${p.valoracion.toFixed(1).replace(".", ",")} · ${p.destino}</p>
        <p class="tarjeta-titulo">${p.nombre}</p>
        <p class="tarjeta-detalle">${p.noches} noches · ${incluye}</p>
        <div class="tarjeta-pie">
          <div>
            <p class="tarjeta-desde">desde</p>
            <p class="tarjeta-precio">${precioAntes}${formatoEuros(p.precio)}</p>
          </div>
          <span class="boton boton-principal">Ver detalles</span>
        </div>
      </div>
    </a>`;
}

// ---------- Fotos de Wikipedia ----------
// La web no tiene imágenes propias, así que pedimos a la API de Wikipedia
// la foto principal de cada artículo (las fotos son de Wikimedia Commons, con licencia libre).
// Si no hay internet, se queda el recuadro gris de "Imagen".
const API_WIKI = "https://en.wikipedia.org/w/api.php?format=json&origin=*&action=query";

async function fotosWiki(titulos, ancho) {
  const fotos = {};
  try {
    const url = API_WIKI + "&redirects=1&prop=pageimages&piprop=thumbnail" +
      "&pithumbsize=" + ancho + "&titles=" + encodeURIComponent(titulos.join("|"));
    const datos = (await (await fetch(url)).json()).query;

    // Wikipedia puede cambiar el título (espacios, redirecciones): seguimos esos cambios
    const cambios = {};
    (datos.normalized || []).concat(datos.redirects || []).forEach(c => cambios[c.from] = c.to);
    const porTitulo = {};
    Object.values(datos.pages).forEach(p => { if (p.thumbnail) porTitulo[p.title] = p.thumbnail.source; });

    titulos.forEach(function (original) {
      let titulo = original;
      while (cambios[titulo]) titulo = cambios[titulo];
      if (porTitulo[titulo]) fotos[original] = porTitulo[titulo];
    });
  } catch (error) {
    console.log("No se han podido cargar las fotos:", error);
  }
  return fotos;
}

// Pone la foto de fondo en un recuadro de imagen
function ponerFoto(elemento, url) {
  if (!url) return;
  elemento.style.backgroundImage = `url("${url}")`;
  elemento.classList.add("con-foto");
}

let fotos = {};

function pintarFotos() {
  document.querySelectorAll("#lista-paquetes [data-foto]").forEach(function (div) {
    ponerFoto(div, fotos[div.dataset.foto]);
  });
}

function pintar() {
  const lista = paquetesFiltrados();
  const paginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
  paginaActual = Math.min(paginaActual, paginas);

  const inicio = (paginaActual - 1) * POR_PAGINA;
  document.getElementById("lista-paquetes").innerHTML =
    lista.slice(inicio, inicio + POR_PAGINA).map(tarjeta).join("");
  pintarFotos();

  document.getElementById("contador").textContent =
    lista.length + (lista.length === 1 ? " resultado" : " resultados");
  document.getElementById("sin-resultados").hidden = lista.length > 0;

  // Paginación: 1, 2, 3 y la flecha de siguiente
  const nav = document.getElementById("paginacion");
  nav.innerHTML = "";
  if (lista.length <= POR_PAGINA) return;
  for (let i = 1; i <= paginas; i++) {
    nav.innerHTML += `<button type="button" class="pagina${i === paginaActual ? " pagina-activa" : ""}" data-pagina="${i}">${i}</button>`;
  }
  if (paginaActual < paginas) {
    nav.innerHTML += `<button type="button" class="pagina" data-pagina="${paginaActual + 1}" aria-label="Siguiente">›</button>`;
  }
}

document.getElementById("paginacion").addEventListener("click", function (e) {
  const boton = e.target.closest("[data-pagina]");
  if (!boton) return;
  paginaActual = Number(boton.dataset.pagina);
  pintar();
  document.querySelector(".resultados").scrollIntoView({ behavior: "smooth" });
});

// El precio se actualiza mientras se mueve la barra
const precio = document.getElementById("filtro-precio");
function pintarPrecio() {
  document.getElementById("precio-valor").textContent = formatoEuros(Number(precio.value));
  const porcentaje = (precio.value - precio.min) / (precio.max - precio.min) * 100;
  precio.style.setProperty("--relleno", porcentaje + "%");
}
precio.addEventListener("input", pintarPrecio);

// Los filtros se aplican solos al cambiarlos, y también con el botón
const filtros = document.getElementById("filtros");
filtros.addEventListener("input", function () { paginaActual = 1; pintar(); });

// Al cambiar "Ofertas y paquetes" también se actualizan el título y la URL
filtros.addEventListener("change", function (e) {
  if (e.target.name !== "categoria") return;
  pintarTitulo(e.target.value);
  guardarTipoEnLaUrl(e.target.value);
});
filtros.addEventListener("submit", function (e) { e.preventDefault(); paginaActual = 1; pintar(); });
filtros.addEventListener("reset", function () {
  setTimeout(function () {
    pintarPrecio();
    // "Quitar filtros" vuelve a "Todos los viajes"
    pintarTitulo("");
    guardarTipoEnLaUrl("");
    paginaActual = 1;
    pintar();
  });
});
document.getElementById("ordenar").addEventListener("change", pintar);

aplicarTipoDeLaUrl();
pintarPrecio();
pintar();

// Las fotos llegan después; cuando llegan se ponen en las tarjetas
fotosWiki(paquetes.map(p => p.foto), 640).then(function (resultado) {
  fotos = resultado;
  pintarFotos();
});
