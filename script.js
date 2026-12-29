(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.primary-nav');
  if (toggle && nav) {
    const closeMenu = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
      toggle.setAttribute('aria-expanded', 'false');
    };
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); } });
    document.addEventListener('click', event => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
  }

  const search = document.querySelector('[data-publication-search]');
  const filters = [...document.querySelectorAll('[data-filter-value]')];
  const cards = [...document.querySelectorAll('[data-publication-card]')];
  if (search || filters.length) {
    const active = { type: 'all', category: 'all' };
    const apply = () => {
      const term = (search?.value || '').trim().toLocaleLowerCase();
      cards.forEach(card => {
        const types = (card.dataset.type || '').split('|');
        const categories = (card.dataset.categories || '').split('|');
        const haystack = (card.dataset.search || card.textContent).toLocaleLowerCase();
        const visible = (active.type === 'all' || types.includes(active.type)) &&
          (active.category === 'all' || categories.includes(active.category)) &&
          haystack.includes(term);
        card.hidden = !visible;
      });
      const visibleCount = cards.filter(card => !card.hidden).length;
      const empty = document.querySelector('[data-filter-empty]');
      if (empty) empty.hidden = visibleCount !== 0;
      const status = document.querySelector('[data-search-status]');
      if (status) status.textContent = visibleCount === 0 ? 'No publications found.' : `${visibleCount} publication${visibleCount === 1 ? '' : 's'} shown.`;
    };
    filters.forEach(button => button.addEventListener('click', () => {
      const group = button.dataset.filterGroup;
      if (!Object.prototype.hasOwnProperty.call(active, group)) return;
      active[group] = button.dataset.filterValue;
      document.querySelectorAll('[data-filter-group="' + group + '"]').forEach(item => {
        const selected = item === button;
        item.classList.toggle('is-active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      apply();
    }));
    search?.addEventListener('input', apply);
    apply();
  }
})();