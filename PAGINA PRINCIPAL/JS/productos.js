// Interactividad para productos

// Mostrar alerta al hacer clic en el precio
document.querySelectorAll('.categoria .btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const producto = this.parentElement.querySelector('h3').textContent;
        alert(`¡Has seleccionado el producto: ${producto}!\nPrecio: ${this.textContent} COP`);
    });
});

// Efecto de resaltar tarjeta al pasar el mouse por la imagen
document.querySelectorAll('.categoria img').forEach(img => {
    img.addEventListener('mouseenter', function() {
        this.parentElement.style.boxShadow = '0 16px 40px rgba(255,215,0,0.28)';
    });
    img.addEventListener('mouseleave', function() {
        this.parentElement.style.boxShadow = '';
    });
});

// Mensaje de bienvenida al cargar la página
window.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        alert('¡Bienvenido a la galería de productos AXEN SPORTS!');
    }, 500);
});// Abrir modal con datos
document.querySelectorAll('.categoria').forEach((item) => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img').src;
        const nombre = item.querySelector('h3').textContent;
        const precio = item.querySelector('.precio').textContent;

        document.getElementById('modal-img').src = img;
        document.getElementById('modal-nombre').textContent = nombre;
        document.getElementById('modal-precio').textContent = `$${precio}`;
        document.getElementById('miModal').style.display = 'block';
    });
});

