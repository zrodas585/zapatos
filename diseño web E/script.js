 // Reemplazá cada `imagen` por la ruta de tu archivo (ej. "img/foto1.jpg") o por una URL de imagen
const productos = [
  {
    nombre: "Bota Folclórica Clásica",
    precio: 68000,
    descripcion: "Suela reforzada y ajuste firme para zapateo y ensayos largos.",
    imagen: "img/producto1.jpg"
  },
  {
    nombre: "Zapatilla Media Punta",
    precio: 45000,
    descripcion: "Flexibilidad y comodidad para trabajo de pie y técnica.",
    imagen: "img/producto2.jpg"
  },
  {
    nombre: "Zapato de Escenario",
    precio: 59000,
    descripcion: "Estabilidad y buen agarre para presentaciones en vivo y peñas.",
    imagen: "img/producto3.jpg"
  },
  {
    nombre: "Bota de Ensayo Reforzada",
    precio: 74000,
    descripcion: "Diseñada para uso frecuente en academia y escenario.",
    imagen: "img/producto4.jpg"
  },
  {
    nombre: "Falda de Ensayo Amplia",
    precio: 29500,
    descripcion: "Caída fluida y movimiento liviano para ensayos de folclore.",
    imagen: "img/producto5.jpg"
  },
  {
    nombre: "Buzo Oversize Neutro",
    precio: 36000,
    descripcion: "Buzo suave y cómodo para todos los días y clases.",
    imagen: "img/producto6.jpg"
  }
];

let indice = 0;

function mostrarProducto() {
  const producto = productos[indice];
  const fotoEl = document.getElementById("foto-producto");
  const tituloEl = document.getElementById("titulo-producto");
  const textoEl = document.getElementById("texto-producto");
  const valorEl = document.getElementById("valor-producto");
  const indicadorEl = document.getElementById("indicador-slide");

  if (!producto) return;

  if (tituloEl) tituloEl.textContent = producto.nombre;
  if (textoEl) textoEl.textContent = producto.descripcion;
  if (valorEl) valorEl.textContent = "$" + producto.precio.toLocaleString("es-AR");
  if (indicadorEl) indicadorEl.textContent = (indice + 1) + " / " + productos.length;

  if (fotoEl) {
    fotoEl.alt = producto.nombre;
    fotoEl.src = producto.imagen;
  }
}

function siguiente() {
  indice = (indice + 1) % productos.length;
  mostrarProducto();
}

function anterior() {
  indice = (indice - 1 + productos.length) % productos.length;
  mostrarProducto();
}

function cambiarTema() {
  document.body.classList.toggle("oscuro");
  const botonTema = document.getElementById("boton-tema");
  if (!botonTema) return;

  if (document.body.classList.contains("oscuro")) {
    botonTema.textContent = "☀️ Día";
  } else {
    botonTema.textContent = "🌙 Noche";
  }
}

function agregarAlCarrito() {
  const producto = productos[indice];
  if (!producto) return;
  alert("🛒 " + producto.nombre + " fue agregado al carrito");
}

window.addEventListener("DOMContentLoaded", () => {
  mostrarProducto();

  const btnTema = document.getElementById("boton-tema");
  const btnCarrito = document.getElementById("boton-carrito");
  const btnAnterior = document.getElementById("boton-anterior");
  const btnSiguiente = document.getElementById("boton-siguiente");

  if (btnTema) btnTema.addEventListener("click", cambiarTema);
  if (btnCarrito) btnCarrito.addEventListener("click", agregarAlCarrito);
  if (btnAnterior) btnAnterior.addEventListener("click", anterior);
  if (btnSiguiente) btnSiguiente.addEventListener("click", siguiente);
});