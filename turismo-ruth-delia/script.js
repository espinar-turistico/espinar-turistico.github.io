// "Ver más": muestra u oculta el detalle de cada tarjeta

// 1. Busca todos los botones "Ver más" de la página
const botones = document.querySelectorAll(".ver-mas");

// 2. A cada botón le dice qué hacer cuando le hacen clic
botones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const tarjeta = boton.closest(".tarjeta");          // la tarjeta de ese botón
    const detalle = tarjeta.querySelector(".detalle");  // su texto escondido

    detalle.classList.toggle("abierto");                // pone o quita la clase "abierto"

    if (detalle.classList.contains("abierto")) {
      boton.textContent = "Ver menos";
    } else {
      boton.textContent = "Ver más";
    }
  });
});

// Buscador: filtra las tarjetas por el nombre del atractivo
const buscador = document.querySelector("#buscar");
const tarjetas = document.querySelectorAll(".tarjeta");

buscador.addEventListener("input", function () {
  const texto = buscador.value.toLowerCase();

  tarjetas.forEach(function (tarjeta) {
    const nombre = tarjeta.querySelector("h3").textContent.toLowerCase();
    tarjeta.style.display = nombre.includes(texto) ? "block" : "none";
  });
});
