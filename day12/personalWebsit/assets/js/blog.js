// blog.js — client-side filtering, search, pagination, reveal

document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const categorySelect = document.getElementById('categorySelect');
    const tagButtons = Array.from(document.querySelectorAll('.tag'));
    const postsGrid = document.getElementById('postsGrid');
    const postCards = Array.from(document.querySelectorAll('.post-card'));
    const pagesContainer = document.getElementById('pages');
    const btnPrev = document.querySelector('.page-btn[data-page="prev"]');
    const btnNext = document.querySelector('.page-btn[data-page="next"]');

    // Pagination config
    const PAGE_SIZE = 4;
    let currentPage = 1;
    let filteredPosts = postCards.slice();

    // Utility: show/hide posts by array
    function renderPosts(list) {
        postCards.forEach(p => p.style.display = 'none');
        const start = (currentPage - 1) * PAGE_SIZE;
        const pageItems = list.slice(start, start + PAGE_SIZE);
        pageItems.forEach(p => p.style.display = '');
        renderPages(Math.ceil(list.length / PAGE_SIZE));
        // trigger reveal for visible
        observeReveal();
    }

    // Build page numbers
    function renderPages(total) {
        pagesContainer.innerHTML = '';
        for (let i = 1; i <= total; i++) {
            const btn = document.createElement('button');
            btn.className = 'page-number' + (i === currentPage ? ' active' : '');
            btn.textContent = i;
            btn.addEventListener('click', () => {
                currentPage = i;
                renderPosts(filteredPosts);
                scrollToTopGrid();
            });
            pagesContainer.appendChild(btn);
        }
        btnPrev.disabled = currentPage === 1;
        btnNext.disabled = currentPage === total || total === 0;
    }

    // Scroll helper
    function scrollToTopGrid() {
        const top = postsGrid.getBoundingClientRect().top + window.scrollY - 100;
        window.scrollTo({ top, behavior: 'smooth' });
    }

    // Filtering logic
    function applyFilters() {
        const q = (searchInput.value || '').trim().toLowerCase();
        const cat = categorySelect.value;
        const activeTag = (tagButtons.find(t => t.classList.contains('active')) || { dataset: { tag: 'all' } }).dataset.tag;

        filteredPosts = postCards.filter(card => {
            const title = (card.dataset.title || '').toLowerCase();
            const tags = (card.dataset.tags || '').toLowerCase();
            const category = (card.dataset.category || '').toLowerCase();

            // category filter
            if (cat !== 'all' && category !== cat) return false;
            // tag filter
            if (activeTag && activeTag !== 'all' && !tags.split(',').includes(activeTag)) return false;
            // search filter
            if (q && !title.includes(q) && !tags.includes(q)) return false;
            return true;
        });
        currentPage = 1;
        renderPosts(filteredPosts);
    }

    // events
    searchInput.addEventListener('input', () => { applyFilters(); });
    searchClear.addEventListener('click', () => { searchInput.value = ''; applyFilters(); });

    categorySelect.addEventListener('change', () => { applyFilters(); });

    tagButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tagButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyFilters();
        });
    });

    btnPrev.addEventListener('click', () => {
        if (currentPage > 1) { currentPage--; renderPosts(filteredPosts); scrollToTopGrid(); }
    });
    btnNext.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredPosts.length / PAGE_SIZE);
        if (currentPage < totalPages) { currentPage++; renderPosts(filteredPosts); scrollToTopGrid(); }
    });

    // Initial render
    filteredPosts = postCards.slice();
    renderPosts(filteredPosts);

    // IntersectionObserver for reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('show');
            }
        });
    }, { threshold: 0.12 });

    function observeReveal() {
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }
    observeReveal();

    // mobile nav toggle (if present)
    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.getElementById('nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('show');
            menuToggle.classList.toggle('open');
        });
    }

    // year
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
});
