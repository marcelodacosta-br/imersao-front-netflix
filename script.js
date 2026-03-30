document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('netflixTheme') || 'dark';

    document.body.setAttribute('data-theme', currentTheme);
    themeToggle.classList.toggle('light', currentTheme === 'light');
    themeToggle.classList.toggle('dark', currentTheme === 'dark');
    themeToggle.setAttribute('aria-pressed', currentTheme === 'light');

    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', newTheme);
        localStorage.setItem('netflixTheme', newTheme);
        themeToggle.classList.toggle('light', newTheme === 'light');
        themeToggle.classList.toggle('dark', newTheme === 'dark');
        themeToggle.setAttribute('aria-pressed', newTheme === 'light');
    });

    // Armazenar perfil ativo no localStorage
    const profileLinks = document.querySelectorAll('.profile-item a');
    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const figcaption = link.querySelector('figcaption');
            const img = link.querySelector('img');
            if (figcaption && img) {
                const profileName = figcaption.textContent;
                const profileImage = img.src;
                localStorage.setItem('activeProfile', JSON.stringify({
                    name: profileName,
                    image: profileImage
                }));
            }
        });
    });
});