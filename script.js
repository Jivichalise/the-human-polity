(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => { if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu(); });
  }

  const search = document.querySelector('[data-publication-search]');
  const filters = document.querySelectorAll('[data-filter-value]');
  const cards = document.querySelectorAll('[data-publication-card]');
  if (search || filters.length) {
    let activeType = 'all';
    let activeCategory = 'all';
    const apply = () => {
      const term = (search?.value || '').trim().toLowerCase();
      cards.forEach(card => {
        const types = (card.dataset.type || '').split('|');
        const categories = (card.dataset.categories || '').split('|');
        const haystack = (card.dataset.search || card.textContent).toLowerCase();
        const visible = (activeType === 'all' || types.includes(activeType)) &&
          (activeCategory === 'all' || categories.includes(activeCategory)) && haystack.includes(term);
        card.hidden = !visible;
      });
      const empty = document.querySelector('[data-filter-empty]');
      if (empty) empty.hidden = [...cards].some(card => !card.hidden);
    };
    filters.forEach(button => button.addEventListener('click', () => {
      const group = button.dataset.filterGroup;
      const value = button.dataset.filterValue;
      document.querySelectorAll(`[data-filter-group="${group}"]`).forEach(item => {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
      if (group === 'type') activeType = value;
      if (group === 'category') activeCategory = value;
      apply();
    }));
    search?.addEventListener('input', apply);
  }
})();
