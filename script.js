// Tema guardado en localStorage
(function initTheme(){
  const saved = localStorage.getItem('theme');
  if (saved === 'light') document.documentElement.classList.add('light');
})();

document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  const themeBtn = document.getElementById('themeBtn');
  const toTop = document.getElementById('toTop');
  const form = document.getElementById('contactForm');

  // Año dinámico
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Toggle de tema
  themeBtn?.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const mode = document.documentElement.classList.contains('light') ? 'light' : 'dark';
    localStorage.setItem('theme', mode);
  });

  // Botón volver arriba
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) toTop.classList.add('show');
    else toTop.classList.remove('show');
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Form demo
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      alert('Pon un email válido 🙂'); return;
    }
    alert('¡Gracias! Te respondo pronto.\n\n' + JSON.stringify(data, null, 2));
    form.reset();
  });
});
