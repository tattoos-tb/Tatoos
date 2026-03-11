// Efecto de scroll suave para los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Validación simple del formulario
const form = document.getElementById('contact-form');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Tu hermana recibirá la solicitud pronto.');
    form.reset();
});

// Cambiar el fondo del header al hacer scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#0a0a0a';
        header.style.padding = '0.5rem 5%';
    } else {
        header.style.background = 'rgba(25, 23, 27, 0.95)';
        header.style.padding = '1rem 5%';
    }
});
