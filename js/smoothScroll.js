// Seleccionamos todos los enlaces internos
const links = document.querySelectorAll('a[href^="#"]');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

    // Si es mobile, cerramos el menú después de hacer click
    const menu = document.getElementById('menu');
    if (!menu.classList.contains('hidden') && window.innerWidth < 768) {
      menu.classList.add('hidden');
    }
  });
});
