document.addEventListener('DOMContentLoaded', () => {

    // ---------------------------------------------
    // FUNCIONALIDAD 1: MENÚ HAMBURGUESA (Solución para el click)
    // ---------------------------------------------
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');
    
    if (menuToggle && mainNav) {
        menuToggle.addEventListener('click', () => {
            // Alterna la clase 'active' en el NAV para mostrarlo (solución CSS)
            mainNav.classList.toggle('active');
            // Alterna la clase 'open' en el botón (para animación 'X')
            menuToggle.classList.toggle('open'); 
        });

        // Cierra el menú si se hace clic en un enlace (en móvil)
        const navLinks = document.querySelectorAll('.nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    mainNav.classList.remove('active');
                    menuToggle.classList.remove('open');
                }
            });
        });
    }

    // ---------------------------------------------
    // FUNCIONALIDAD 2: LIGHTBOX (Galería) - Solo funciona en galeria.html
    // ---------------------------------------------
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxLocation = document.getElementById('lightbox-location');
    const lightboxDate = document.getElementById('lightbox-date');
    const lightboxDesc = document.getElementById('lightbox-desc');
    const closeBtn = document.querySelector('.close-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // ABRIR LIGHTBOX al hacer clic en un ítem de la galería
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Sale si no estamos en la página de galería
            if (!lightbox) return; 
            
            const imgSrc = item.getAttribute('data-img-src');
            const title = item.getAttribute('data-title');
            const location = item.getAttribute('data-location');
            const date = item.getAttribute('data-date');
            const desc = item.getAttribute('data-desc');
            
            lightboxImg.src = imgSrc;
            lightboxTitle.textContent = title;
            lightboxLocation.textContent = location || 'No especificado';
            lightboxDate.textContent = date || 'No especificado';
            lightboxDesc.textContent = desc;

            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; 
        });
    });

    // CERRAR LIGHTBOX al hacer clic en la 'X' o fuera
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; 
        });
    }
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }

    // ---------------------------------------------
    // FUNCIONALIDAD 3: FILTROS DE GALERÍA (Pestañas)
    // ---------------------------------------------
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');

            galleryItems.forEach(item => {
                if (filterValue === 'all' || item.classList.contains(filterValue)) {
                    item.style.display = 'block'; 
                } else {
                    item.style.display = 'none'; 
                }
            });
        });
    });

}); // FIN DEL document.addEventListener('DOMContentLoaded')


// ==============================================
// FUNCIONALIDAD 4: FORMULARIO A WHATSAPP
// Esta función es GLOBAL para ser llamada por el onsubmit del formulario de contacto.html
// ==============================================
function enviarMensajeWhatsapp(event) {
    event.preventDefault(); 
    
    const form = document.getElementById('contact-whatsapp-form');
    if (!form) return;

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    const phoneNumber = '51928474093'; 

    const whatsappMessage = `
*Consulta de Página Web - Talento Juvenil*
Hola, mi nombre es: ${name}
Correo: ${email}
Teléfono (Opcional): ${phone}
Asunto de la consulta: ${subject || 'Sin especificar'}
Mensaje: 
${message}
----------------------------------------
`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, '_blank'); 
}