document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('botao');
    const themeIcon = document.getElementById('themeIcon');
    const body = document.body;

    // Verificar tema salvo
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    }

    // Alternar tema
    themeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            themeIcon.className = 'fas fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.className = 'fas fa-moon';
           
            localStorage.setItem('theme', 'dark');
        }
    });
});



