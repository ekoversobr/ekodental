import './site.js';

document.querySelectorAll('[data-hide-after]').forEach((notice) => {
  if (Date.now() >= Date.parse(notice.dataset.hideAfter)) {
    notice.remove();
  }
});

const navbar = document.getElementById('navbar');
const menuButton = navbar?.querySelector('.mobile-menu-btn');
const menu = document.getElementById('menu-principal');

if (navbar && menuButton && menu) {
  navbar.classList.add('nav-ready');

  const isOpen = () => menuButton.getAttribute('aria-expanded') === 'true';
  const setMenuOpen = (open) => {
    menu.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  menuButton.addEventListener('click', () => {
    const open = !isOpen();
    setMenuOpen(open);
    if (open) menu.querySelector('a')?.focus();
  });

  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  const closeOutside = (event) => {
    if (isOpen() && !navbar.contains(event.target)) setMenuOpen(false);
  };
  document.addEventListener('pointerdown', closeOutside);
  document.addEventListener('focusin', closeOutside);

  const desktopLayout = window.matchMedia('(min-width: 74rem)');
  desktopLayout.addEventListener('change', () => {
    if (desktopLayout.matches) setMenuOpen(false);
  });
}

const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const slides = Array.from(carousel.querySelectorAll('[data-slide]'), (element) => ({
    name: element.dataset.slide,
    photo: element instanceof HTMLTemplateElement ? null : element,
    template: element instanceof HTMLTemplateElement ? element : null,
  }));
  const controls = carousel.querySelector('.cover-controls');
  const label = carousel.querySelector('.cover-label');
  const number = label.querySelector('span');
  let current = 0;
  let selected = 0;

  async function changePhoto(step) {
    const next = (selected + step + slides.length) % slides.length;
    selected = next;
    if (next === current) return;

    const slide = slides[next];
    slide.photo ??= document.importNode(slide.template.content.firstElementChild, true);
    try {
      await slide.photo.decode();
    } catch {
      if (next === selected) selected = current;
      return;
    }

    if (next !== selected || next === current) return;
    slides[current].photo.replaceWith(slide.photo);
    current = next;
    label.firstChild.textContent = `${slide.name} `;
    number.textContent = `${next + 1} de ${slides.length}`;
  }

  controls.hidden = false;
  controls.querySelectorAll('[data-slide-step]').forEach((button) => {
    button.addEventListener('click', () => changePhoto(Number(button.dataset.slideStep)));
  });
  controls.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      changePhoto(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
}

const floatingContact = document.querySelector('.whatsapp-float');
if (floatingContact && 'IntersectionObserver' in window) {
  const visibleTargets = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.5) visibleTargets.add(entry.target);
      else visibleTargets.delete(entry.target);
    }
    floatingContact.hidden = visibleTargets.size > 0;
  }, { threshold: 0.5, rootMargin: '-78px 0px 0px' });

  document.querySelectorAll('main a.btn[href^="https://wa.me/"], .person-contact, .team-filter, .directory .analytics-consent, .site-footer').forEach((target) => {
    observer.observe(target);
  });
}


const filter = document.querySelector('.team-filter');
if (filter) {
  const select = filter.querySelector('select');
  const groups = document.querySelectorAll('[data-team-group]');
  function updateTeam() {
    let count = 0;
    for (const group of groups) {
      const cards = group.querySelectorAll('[data-areas]');
      for (const card of cards) {
        card.hidden = !!select.value && !card.dataset.areas.split(' ').includes(select.value);
        if (!card.hidden) count++;
      }
      group.hidden = !group.querySelector('[data-areas]:not([hidden])');
    }
    filter.querySelector('[role=status]').textContent = count === 1 ? '1 dentista' : count + ' dentistas';
  }
  function showProfile() {
    const card = document.getElementById(location.hash.slice(1));
    if (!card?.matches('[data-areas]')) return;
    if (card.hidden) {
      select.value = '';
      updateTeam();
    }
    card.querySelector('details').open = true;
    card.scrollIntoView({ block: 'start' });
  }
  filter.hidden = false;
  select.addEventListener('change', () => {
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    updateTeam();
  });
  window.addEventListener('hashchange', showProfile);
  updateTeam();
  showProfile();
}
