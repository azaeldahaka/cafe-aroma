// Seleccionamos los elementos
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu');

// Toggle: mostrar/ocultar menú
menuBtn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});
