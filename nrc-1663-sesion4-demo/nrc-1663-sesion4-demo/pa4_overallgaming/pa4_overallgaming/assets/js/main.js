/* Overall Gaming (PA4) - JavaScript puro */

/* ===== Menú hamburguesa ===== */
var menuBoton = document.getElementById("menu-boton");
var menuPrincipal = document.getElementById("menu-principal");

function abrirMenu() {
  menuPrincipal.classList.add("abierto");
  menuBoton.setAttribute("aria-expanded", "true");
  menuBoton.setAttribute("aria-label", "Cerrar menú");
}

function cerrarMenu() {
  menuPrincipal.classList.remove("abierto");
  menuBoton.setAttribute("aria-expanded", "false");
  menuBoton.setAttribute("aria-label", "Abrir menú");
}

if (menuBoton && menuPrincipal) {
  menuBoton.addEventListener("click", function () {
    if (menuPrincipal.classList.contains("abierto")) {
      cerrarMenu();
    } else {
      abrirMenu();
    }
  });

  /* Al pasar a escritorio (más de 992 px) el menú se reinicia */
  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      cerrarMenu();
    }
  });
}

/* ===== Botón para volver arriba ===== */
var botonSubir = document.querySelector(".volver-arriba");

function actualizarBotonSubir() {
  var desplazamiento = window.pageYOffset;
  if (desplazamiento > 500) {
    botonSubir.classList.add("visible");
  } else {
    botonSubir.classList.remove("visible");
  }
}

if (botonSubir) {
  window.addEventListener("scroll", actualizarBotonSubir);
  actualizarBotonSubir(); /* estado correcto al cargar la página */
}
