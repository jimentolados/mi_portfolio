// Menú responsive
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));

// Efecto parallax para el fondo
window.addEventListener('scroll', () => {
  const hero = document.querySelector('.hero');
  hero.style.backgroundPositionY = `${window.scrollY * 0.5}px`;
});

// Animaciones al hacer scroll
const sections = document.querySelectorAll('.section');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      entry.target.style.transition = 'opacity 1s ease, transform 1s ease';
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.2 });

sections.forEach(section => {
  section.style.opacity = '0';
  section.style.transform = 'translateY(50px)';
  observer.observe(section);
});

// Efecto de sombra dinámica en la foto
const foto = document.getElementById('foto-alvaro');
foto.addEventListener('mousemove', e => {
  const rect = foto.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  foto.style.boxShadow = `${-x / 10}px ${-y / 10}px 40px rgba(0,170,255,0.8)`;
});
foto.addEventListener('mouseleave', () => {
  foto.style.boxShadow = '0 0 25px rgba(0,170,255,0.7)';
});
