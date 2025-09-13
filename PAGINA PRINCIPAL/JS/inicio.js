document.addEventListener("DOMContentLoaded", () => {
  console.log("Bienvenido a AXEN SPORTS 🏋️‍♂️");

  // ========= MENÚ DESPLEGABLE =========
  const btnAbrir = document.getElementById("abrirMenu");
  const menu = document.getElementById("contenidoMenu");

  btnAbrir.addEventListener("click", () => {
    menu.classList.toggle("mostrar"); // Activa la visibilidad del menú
  });

  // ========= TEXTO SOBRE LA IMAGEN =========
  const overlay = document.createElement("div");
  overlay.classList.add("overlay-text");
  overlay.textContent = "AXEN SPORTS";
  document.querySelector(".inicio").appendChild(overlay);
  overlay.classList.add("animar-texto");

  // ========= CARRUSEL =========
  const carrusel = document.querySelector(".carrusel");

  const btnIzquierda = document.createElement("button");
  btnIzquierda.textContent = "⬅";
  btnIzquierda.classList.add("btn-carrusel", "izquierda");

  const btnDerecha = document.createElement("button");
  btnDerecha.textContent = "➡";
  btnDerecha.classList.add("btn-carrusel", "derecha");

  carrusel.parentElement.insertBefore(btnIzquierda, carrusel);
  carrusel.parentElement.appendChild(btnDerecha);

  btnIzquierda.addEventListener("click", () => {
    carrusel.scrollBy({ left: -300, behavior: "smooth" });
  });

  btnDerecha.addEventListener("click", () => {
    carrusel.scrollBy({ left: 300, behavior: "smooth" });
  });

  let autoScroll = setInterval(() => {
    carrusel.scrollBy({ left: 300, behavior: "smooth" });
    if (carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth) {
      carrusel.scrollTo({ left: 0, behavior: "smooth" });
    }
  }, 4000);

  carrusel.addEventListener("mouseenter", () => clearInterval(autoScroll));
  carrusel.addEventListener("mouseleave", () => {
    autoScroll = setInterval(() => {
      carrusel.scrollBy({ left: 300, behavior: "smooth" });
      if (carrusel.scrollLeft + carrusel.clientWidth >= carrusel.scrollWidth) {
        carrusel.scrollTo({ left: 0, behavior: "smooth" });
      }
    }, 4000);
  });
});
