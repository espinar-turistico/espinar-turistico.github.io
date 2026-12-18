// ---------- Menú del celular (☰) ----------
const botonMenu = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");

if (botonMenu && menu) {
  botonMenu.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");
    botonMenu.setAttribute("aria-expanded", abierto);
  });

  menu.querySelectorAll("a").forEach((enlace) => {
    enlace.addEventListener("click", () => {
      menu.classList.remove("abierto");
      botonMenu.setAttribute("aria-expanded", "false");
    });
  });
}

// ---------- Botón "Ver más": abre la información completa ----------
document.querySelectorAll(".ver-mas").forEach((boton) => {
  boton.addEventListener("click", () => {
    const tarjeta = boton.closest(".tarjeta");
    if (tarjeta) abrirVentana(tarjeta);
  });
});

function abrirVentana(tarjeta) {
  const ventana = document.createElement("div");
  ventana.className = "modal";
  ventana.setAttribute("role", "dialog");
  ventana.setAttribute("aria-modal", "true");

  const caja = document.createElement("div");
  caja.className = "modal-contenido";

  const cerrar = document.createElement("button");
  cerrar.className = "modal-cerrar";
  cerrar.textContent = "✕";
  cerrar.setAttribute("aria-label", "Cerrar");
  caja.append(cerrar);

  const imagen = tarjeta.querySelector("img");
  if (imagen) caja.append(imagen.cloneNode(true));

  const texto = document.createElement("div");
  texto.className = "modal-texto";
  ["h3", ".lugar", ".detalle"].forEach((selector) => {
    const parte = tarjeta.querySelector(selector);
    if (parte) texto.append(parte.cloneNode(true));
  });
  caja.append(texto);

  ventana.append(caja);
  document.body.append(ventana);
  document.body.classList.add("modal-abierto");

  function cerrarVentana() {
    ventana.remove();
    document.body.classList.remove("modal-abierto");
    document.removeEventListener("keydown", alPresionarTecla);
  }

  function alPresionarTecla(e) {
    if (e.key === "Escape") cerrarVentana();
  }

  cerrar.addEventListener("click", cerrarVentana);
  ventana.addEventListener("click", (e) => {
    if (e.target === ventana) cerrarVentana();
  });
  document.addEventListener("keydown", alPresionarTecla);
}