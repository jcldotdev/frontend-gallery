import { Collapse, Drawer } from './bootstrap/bootstrap.bundle.min.js';

const menu = document.getElementById('menu');
const toggler = document.querySelector('[aria-controls="menu"]');
const drawer = menu instanceof HTMLDialogElement;

function closeMenu() {
    if (drawer && menu.open) Drawer.getOrCreateInstance(menu).hide();
    if (!drawer && menu.classList.contains('show')) {
        Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
    }
}

menu.addEventListener('click', event => {
    if (getComputedStyle(toggler).display !== 'none' && event.target.closest('a[href^="#"]')) closeMenu();
});

window.addEventListener('resize', () => {
    if (getComputedStyle(toggler).display === 'none') closeMenu();
});
