
const elements = document.querySelectorAll('.fade-in');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) el.classList.add('show');
  });
}
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();


const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-theme');
  themeToggle.textContent = '🌙 Тёмная тема';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-theme');
  const isLight = body.classList.contains('light-theme');
  themeToggle.textContent = isLight ? '🌙 Тёмная тема' : '☀️ Светлая тема';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});