const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('#nav-links');
menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    navLinks.classList.toggle('open');
});
navLinks.addEventListener('click', e => {
    if (e.target.matches('a')) {
        navLinks.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
    }
});
document.querySelector('#year').textContent = new Date().getFullYear();
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
        });
    }, { threshold: .1 }); items.forEach(item => observer.observe(item));
} else { items.forEach(item => item.classList.add('visible')); }