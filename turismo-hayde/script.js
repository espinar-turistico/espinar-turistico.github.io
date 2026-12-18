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
