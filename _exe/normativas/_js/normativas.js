// Opcional: pequeñas mejoras de UX/accesibilidad
document.addEventListener('DOMContentLoaded', () => {
  // Abre el primer bloque por defecto en desktop
  if (window.matchMedia('(min-width: 768px)').matches) {
    const first = document.querySelector('.normativas details');
    if (first) first.setAttribute('open', '');
  }

  // Enfocar summary al abrir con teclado
  document.querySelectorAll('.normativas summary').forEach(s => {
    s.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        s.parentElement.open = !s.parentElement.open;
      }
    });
  });
});
