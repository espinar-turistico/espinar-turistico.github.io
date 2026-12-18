// 1. Menú ☰ del celular: lo muestra u oculta

const botonMenu = document.querySelector("#menu-btn");
const menu = document.querySelector("#menu");

botonMenu.addEventListener("click", function () {
  menu.classList.toggle("visible");                 // pone o quita la clase "visible"

  // avisa si el menú está abierto (ayuda a lectores de pantalla)
  botonMenu.setAttribute("aria-expanded", menu.classList.contains("visible"));
});

// Al tocar un enlace del menú, el menú se cierra
menu.querySelectorAll("a").forEach(function (enlace) {
  enlace.addEventListener("click", function () {
    menu.classList.remove("visible");
    botonMenu.setAttribute("aria-expanded", "false");
  });
});

// 2. "Ver más": muestra u oculta el detalle de cada tarjeta

// Busca todos los botones "Ver más" de la página
const botones = document.querySelectorAll(".ver-mas");

// A cada botón le dice qué hacer cuando le hacen clic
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

// 3. Movimiento al bajar la página (scroll)

const barra = document.querySelector(".barra");
const portada = document.querySelector(".portada");
const progreso = document.querySelector("#progreso");

// Si la persona pidió menos movimiento en su equipo, no se anima nada
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

window.addEventListener("scroll", function () {
  const bajado = window.scrollY;                                   // cuánto se ha bajado
  const total = document.body.scrollHeight - window.innerHeight;   // cuánto se puede bajar

  progreso.style.width = (bajado / total) * 100 + "%";             // barra de progreso
  barra.classList.toggle("bajando", bajado > 50);                  // barra más pequeña

  if (!sinMovimiento) {
    portada.style.setProperty("--desplaza", bajado * 0.4 + "px");  // la foto se mueve más lento
  }
});

// 4. Los elementos aparecen cuando llegas a ellos

const paraRevelar = document.querySelectorAll("h2, .tarjeta, iframe, #datos ul");

const vigilante = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");   // aparece
      vigilante.unobserve(entrada.target);       // ya no hace falta vigilarlo
    }
  });
}, { threshold: 0.15 });

paraRevelar.forEach(function (elemento, numero) {
  elemento.classList.add("revelar");
  if (elemento.classList.contains("tarjeta")) {
    elemento.style.setProperty("--retraso", (numero % 2) * 0.15 + "s");   // una entra después de otra
  }
  vigilante.observe(elemento);
});

// 5. Las tarjetas se inclinan un poco al mover el mouse (solo en PC)

if (!sinMovimiento && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".tarjeta").forEach(function (tarjeta) {

    tarjeta.addEventListener("mousemove", function (evento) {
      const caja = tarjeta.getBoundingClientRect();
      const x = (evento.clientX - caja.left) / caja.width - 0.5;    // de -0.5 a 0.5
      const y = (evento.clientY - caja.top) / caja.height - 0.5;
      tarjeta.style.transform = "perspective(800px) rotateX(" + (-y * 4) + "deg) rotateY(" + (x * 4) + "deg)";
    });

    tarjeta.addEventListener("mouseleave", function () {
      tarjeta.style.transform = "";                                 // vuelve a su lugar
    });
  });
}
