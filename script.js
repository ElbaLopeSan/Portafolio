// Año en footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


// Tema claro/oscuro con preferencia guardada
const themeBtn = document.getElementById('theme');
const saved = localStorage.getItem('theme');
if (saved === 'light') document.body.classList.add('light');


if (themeBtn) {
themeBtn.addEventListener('click', () => {
document.body.classList.toggle('light');
localStorage.setItem('theme', document.body.classList.contains('light') ? 'light' : 'dark');
});
}


// (Opcional) Filtro simple por tag desde hash ?tag=
const params = new URLSearchParams(location.search);
const tag = params.get('tag');
if (tag) {
const cards = document.querySelectorAll('#project-grid .card');
cards.forEach((c) => {
const tags = (c.dataset.tags || '').split(',');
c.style.display = tags.includes(tag) ? '' : 'none';
});
}