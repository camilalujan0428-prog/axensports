document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector(".formulario-tienda");

    formulario.addEventListener("submit", function (e) {
        e.preventDefault();

        const nombre = document.getElementById("nombre").value.trim();
        const producto = document.getElementById("producto").value;

        if (nombre && producto) {
            alert(`Gracias, ${nombre}, tu pedido de "${producto}" ha sido recibido.`);
            formulario.reset();
        } else {
            alert("Por favor completa todos los campos obligatorios.");
        }
    });
});
