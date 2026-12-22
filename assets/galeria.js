const filtros = document.querySelector('#filtros');
const botones = filtros.querySelectorAll('button');
const proyectos = document.querySelectorAll('[data-tecnologia]');
const recuento = document.querySelector('#recuento');
const rejilla = document.querySelector('.rejilla');

filtros.hidden = false;

filtros.addEventListener('click', event => {
    const filtro = event.target.closest('button');
    if (!filtro) return;

    const tecnologia = filtro.dataset.filtro;
    const mostrarTodas = tecnologia === 'todas';
    rejilla.classList.toggle('filtrada', !mostrarTodas);
    botones.forEach(boton => boton.setAttribute('aria-pressed', String(boton === filtro)));
    let visibles = 0;
    proyectos.forEach(proyecto => {
        proyecto.hidden = !mostrarTodas && proyecto.dataset.tecnologia !== tecnologia;
        if (!proyecto.hidden) visibles++;
    });
    recuento.textContent = visibles === 1 ? '1 proyecto' : `${visibles} proyectos`;
});
