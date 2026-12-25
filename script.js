// Navigation responsive : ouvrir et fermer le menu sur mobile.
const menuToggle = document.getElementById('menuToggle');
const nav = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isExpanded));
  nav.classList.toggle('open', !isExpanded);
});

const navLinks = [...document.querySelectorAll('.nav-links a')];
navLinks.forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

// Mettre en évidence la section visible lorsque l'on fait défiler la page.
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
    if (!visible.length) return;

    const activeId = `#${visible[0].target.id}`;
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === activeId);
    });
  }, {
    rootMargin: '-20% 0px -53% 0px',
    threshold: [0, .2, .4, .6, 1]
  });
  sections.forEach(section => observer.observe(section));
}

// Fenêtre affichant les crédits des images réelles et la nature illustrative des graphiques.
const creditDialog = document.getElementById('creditDialog');
document.getElementById('creditsOpen').addEventListener('click', () => creditDialog.showModal());
document.getElementById('creditsClose').addEventListener('click', () => creditDialog.close());
creditDialog.addEventListener('click', event => {
  if (event.target === creditDialog) creditDialog.close();
});
