document.querySelectorAll('[data-menu-checkbox]').forEach(control => {
    const menu = document.getElementById(control.getAttribute('aria-controls'));
    menu.addEventListener('click', event => {
        if (event.target.closest('a')) control.checked = false;
    });
    control.closest('header').addEventListener('keydown', event => {
        if (event.key === 'Escape' && control.checked) {
            control.checked = false;
            control.focus();
        }
    });
});
