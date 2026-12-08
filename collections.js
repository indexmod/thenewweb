(() => {
  const menu = document.querySelector('.collections');
  const gallery = document.querySelector('main');
  const cards = [...gallery.querySelectorAll('[data-year]')];
  const sections = [...gallery.querySelectorAll(':scope > section')];
  const years = [...new Set(cards.map(card => card.dataset.year))].sort((a, b) => b - a);
  const eventKey = 'byob-berlin-25';
  const buttons = new Map();

  function apply(key) {
    if (!buttons.has(key)) key = 'all';
    for (const [value, button] of buttons) button.setAttribute('aria-pressed', String(value === key));
    for (const card of cards) {
      card.hidden = key !== 'all' && card.dataset.year !== key && card.dataset.collection !== key;
      if (card.hidden) {
        for (const preview of card.querySelectorAll('details.preview[open]')) preview.open = false;
      }
    }
    for (const section of sections) section.hidden = !section.querySelector('[data-year]:not([hidden])');
    gallery.classList.toggle('is-filtered', key !== 'all');
  }

  function add(group, key, label) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      const url = new URL(location.href);
      if (key === 'all') url.searchParams.delete('collection');
      else url.searchParams.set('collection', key);
      if (url.href !== location.href) history.pushState(null, '', url.href);
      apply(key);
    });
    buttons.set(key, button);
    group.append(button);
  }

  const yearGroup = menu.querySelector('.collection-years');
  add(yearGroup, 'all', 'Все проекты');
  for (const year of years) add(yearGroup, year, year);
  add(menu.querySelector('.collection-events'), eventKey, 'BYOB Berlin 25');
  const read = () => apply(new URLSearchParams(location.search).get('collection') || 'all');
  window.addEventListener('popstate', read);
  read();
  menu.hidden = false;
})();
