const btn = document.getElementById('hamburger-btn');
const menu = document.getElementById('nav-menu');

btn.addEventListener('click', () => {
    menu.classList.toggle('active');

    if (menu.classList.contains('active')) {
        btn.textContent = '✕';
        btn.setAttribute('aria-label', 'Fermer le menu');
    } else {
        btn.textContent = '☰';
        btn.setAttribute('aria-label', 'Ouvrir le menu');
    }
});

