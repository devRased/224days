document.addEventListener('DOMContentLoaded', () => {
    // Mobile nav toggle
    const navToggle = document.getElementById('navToggle');
    const mobileNav = document.getElementById('mobileNav');
    const mobileClose = document.getElementById('mobileClose');
    navToggle && navToggle.addEventListener('click', () => {
        mobileNav.classList.add('open');
    });
    mobileClose && mobileClose.addEventListener('click', () => {
        mobileNav.classList.remove('open');
    });

    // Search overlay
    const openSearch = document.getElementById('openSearch');
    const searchOverlay = document.getElementById('searchOverlay');
    const searchClose = document.getElementById('searchClose');
    openSearch && openSearch.addEventListener('click', () => searchOverlay.classList.add('visible'));
    searchClose && searchClose.addEventListener('click', () => searchOverlay.classList.remove('visible'));

    // Footer year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Back to top
    const btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.innerText = '↑';
    document.body.appendChild(btn);
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) btn.classList.add('visible'); else btn.classList.remove('visible');
    });

    // Simple newsletter form handler (demo)
    const form = document.getElementById('newsletterForm');
    form && form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thanks! (Demo) — you can wire this to your mailing service.');
        form.reset();
    });
});
