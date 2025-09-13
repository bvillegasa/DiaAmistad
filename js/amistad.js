document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('logoutBtn').addEventListener('click', function() {
        window.location.href = '../html/invitacion.html';
    });

    // Galería interactiva
    const galeria = document.querySelector('.galeria');
    const descDiv = document.getElementById('fotoDesc');
    if (galeria && descDiv) {
        galeria.querySelectorAll('img').forEach(img => {
            img.addEventListener('click', function(e) {
                descDiv.textContent = img.getAttribute('data-desc');
                descDiv.style.display = 'block';
                e.stopPropagation();
            });
        });
        // Ocultar descripción al hacer click fuera
        document.addEventListener('click', function(e) {
            if (!galeria.contains(e.target)) {
                descDiv.style.display = 'none';
            }
        });
    }

    // Botón WhatsApp interactivo
    const btnWhatsapp = document.getElementById('btnWhatsapp');
    const mensajeWhatsapp = document.getElementById('mensajeWhatsapp');
    if (btnWhatsapp && mensajeWhatsapp) {
        btnWhatsapp.addEventListener('click', function() {
            mensajeWhatsapp.classList.add('visible');
        });
        // Cerrar ventana emergente al hacer click fuera de la burbuja o en el fondo
        mensajeWhatsapp.addEventListener('click', function(e) {
            if (e.target === mensajeWhatsapp) {
                mensajeWhatsapp.classList.remove('visible');
            }
        });
    }
});
