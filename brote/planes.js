const seleccion = document.querySelector('#plan-seleccionado');

document.querySelectorAll('[data-plan]').forEach(enlace => {
    enlace.addEventListener('click', () => {
        seleccion.textContent = `Plan seleccionado para la demostración: ${enlace.dataset.plan}.`;
    });
});

document.querySelector('form[data-demo]').addEventListener('submit', () => {
    seleccion.textContent = '';
});
