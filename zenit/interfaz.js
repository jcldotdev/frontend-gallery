const tema = document.querySelector('#btn-tema');
tema.addEventListener('click', () => {
    const oscuro = document.documentElement.classList.toggle('dark');
    tema.setAttribute('aria-pressed', String(oscuro));
});

const botonMenu = document.querySelector('#btn-menu');
const menu = document.querySelector('#menu');

function abrirMenu(abierto) {
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    menu.classList.toggle('hidden', !abierto);
    menu.classList.toggle('flex', abierto);
}

botonMenu.addEventListener('click', () => {
    abrirMenu(botonMenu.getAttribute('aria-expanded') === 'false');
});

menu.addEventListener('click', event => {
    if (event.target.closest('a')) abrirMenu(false);
});

document.querySelector('header').addEventListener('keydown', event => {
    if (event.key === 'Escape' && botonMenu.getAttribute('aria-expanded') === 'true') {
        abrirMenu(false);
        botonMenu.focus();
    }
});

matchMedia('(min-width: 768px)').addEventListener('change', () => abrirMenu(false));
