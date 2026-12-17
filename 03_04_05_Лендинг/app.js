(() => {
  const examples = {
    build: { title: 'Строительство', subtitle: 'Работы и материалы для строительных проектов', tags: ['Москва', 'Строительство', '44-ФЗ'] },
    tech: { title: 'Оборудование', subtitle: 'Поставка техники и оборудования для организаций', tags: ['Все регионы', 'Оборудование', '223-ФЗ'] },
  };
  const tabs = Array.from(document.querySelectorAll('[data-profile]'));
  const title = document.querySelector('#profile-title');
  const subtitle = document.querySelector('#profile-subtitle');
  const tags = document.querySelector('#profile-tags');
  const panel = document.querySelector('#profile-panel');

  function selectProfile(tab, focus = false) {
    const example = examples[tab.dataset.profile];
    if (!example || !title || !subtitle || !tags || !panel) return;
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    title.textContent = example.title;
    subtitle.textContent = example.subtitle;
    tags.replaceChildren(...example.tags.map(label => {
      const chip = document.createElement('span');
      chip.textContent = label;
      return chip;
    }));
    panel.setAttribute('aria-labelledby', tab.id);
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectProfile(tab));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 :
        (index + (event.key === 'ArrowRight' || event.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
      selectProfile(tabs[next], true);
    });
  });
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('reveal-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  }
})();
