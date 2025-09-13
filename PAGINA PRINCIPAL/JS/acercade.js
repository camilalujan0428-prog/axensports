document.addEventListener("DOMContentLoaded", function () {
    console.log("Página Acerca de cargada correctamente.");
    
    // Ejemplo: alerta si el usuario visita por primera vez
    if (!localStorage.getItem("visitadoAcercaDe")) {
        alert("¡Gracias por visitar nuestra historia!");
        localStorage.setItem("visitadoAcercaDe", true);
    }
});
   