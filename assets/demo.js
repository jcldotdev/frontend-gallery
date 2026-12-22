document.querySelectorAll('form[data-demo]').forEach(form => {
    const status = form.querySelector('[role="status"]');
    form.addEventListener('submit', event => {
        event.preventDefault();
        form.reset();
        status.textContent = form.dataset.success;
    });
    form.querySelector('button[type="submit"]').disabled = false;
    form.addEventListener('input', () => {
        status.textContent = '';
    });
});
