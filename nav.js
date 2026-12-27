// Shared header and footer — injected into every page

const MAX_LINK = 'https://max.ru/u/f9LHodD0cOJED4Pjd_kQjh36VllBLFJ6e9O1iuunwgQ6yELzlDR-bTbPFfg';
const WA_LINK = 'https://wa.me/79646418016';

// Fallback icon shown wherever a product photo is missing
const LEAF_PLACEHOLDER_ICON = '<svg class="leaf-placeholder-icon" viewBox="0 0 64 64" fill="none">'
  + '<path d="M28,58 C26,44 30,28 32,22" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>'
  + '<path d="M0,0 C-5,-8 -4,-17 0,-22 C4,-17 5,-8 0,0 Z" fill="currentColor" transform="translate(27,48) rotate(-50) scale(0.9)"/>'
  + '<path d="M0,0 C-5,-8 -4,-17 0,-22 C4,-17 5,-8 0,0 Z" fill="currentColor" transform="translate(31,38) rotate(50) scale(0.9)"/>'
  + '<path d="M0,0 C-5,-8 -4,-17 0,-22 C4,-17 5,-8 0,0 Z" fill="currentColor" transform="translate(29,28) rotate(-45) scale(0.8)"/>'
  + '<path d="M0,0 C-5,-8 -4,-17 0,-22 C4,-17 5,-8 0,0 Z" fill="currentColor" transform="translate(33,22) rotate(42) scale(0.75)"/>'
  + '<path d="M0,0 C-5,-8 -4,-17 0,-22 C4,-17 5,-8 0,0 Z" fill="currentColor" transform="translate(32,22) scale(0.95)"/>'
  + '<path d="M0,-2 L0,-19" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" stroke-linecap="round" transform="translate(32,22) scale(0.95)"/>'
  + '</svg>';

window.leafPlaceholderHTML = function (wrapClass) {
  return '<div class="' + wrapClass + '">' + LEAF_PLACEHOLDER_ICON + '</div>';
};

// Toggle catalog dropdown and navigate to catalog page
window.toggleCatalogMenu = function (btn) {
  const menu = btn.nextElementSibling;
  const wasOpen = menu.classList.contains('open');
  document.querySelectorAll('.contact-dropdown.open').forEach(m => m.classList.remove('open'));
  if (!wasOpen) {
    menu.classList.add('open');
    location.href = 'index.html#catalog';
  }
};

// Toggle the Telegram/MAX dropdown under a "Написать"/"Заказать" button
window.toggleContactMenu = function (btn) {
  const menu = btn.nextElementSibling;
  const wasOpen = menu.classList.contains('open');
  document.querySelectorAll('.contact-dropdown.open').forEach(m => m.classList.remove('open'));
  if (!wasOpen) menu.classList.add('open');
};
document.addEventListener('click', (e) => {
  if (!e.target.closest('.contact-menu')) {
    document.querySelectorAll('.contact-dropdown.open').forEach(m => m.classList.remove('open'));
  }
});

(function () {
  const page = location.pathname.split('/').pop() || 'index.html';

  const catalogPages = ['soap.html','cosmetics.html','teas.html','sets.html'];
  const catalogActive = catalogPages.includes(page) ? 'active' : '';

  const header = `
    <header class="site-header">
      <div class="header-menu">
        <button type="button" class="header-button" aria-label="Меню" aria-expanded="false" aria-controls="header-navigation">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        <nav id="header-navigation" class="header-panel header-navigation" aria-label="Основное меню" hidden>
          <a href="index.html#about" class="header-panel-link">Обо мне</a>
          <a href="index.html#catalog" class="header-panel-link ${catalogActive}">Каталог</a>
          <a href="where-to-buy.html" class="header-panel-link mobile-buy-only ${page === 'where-to-buy.html' ? 'active' : ''}">Где купить</a>
          <a href="index.html#contacts" class="header-panel-link">Контакты</a>
        </nav>
      </div>
      <a href="index.html" class="header-brand">
        <span class="header-emblem" aria-hidden="true">
          <img src="images/emi-hortis-crest.png" alt="">
        </span>
        <span class="logo-title">Emi Hortis</span>
        <span class="logo-year">2016</span>
      </a>
      <div class="header-actions">
        <button type="button" class="header-button" aria-label="Поиск" aria-expanded="false" aria-controls="header-search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.2 15.2 4.8 4.8"/></svg>
        </button>
        <div id="header-search" class="header-panel header-search" role="search" aria-label="Поиск по каталогу" hidden>
          <input type="search" aria-label="Поиск по каталогу" placeholder="Поиск по каталогу" autocomplete="off">
          <p class="search-status" role="status"></p>
          <ul class="search-results" aria-label="Результаты поиска"></ul>
        </div>
        <button type="button" class="header-button" aria-label="Написать" aria-expanded="false" aria-controls="header-contact">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/><path d="M8 9h8m-8 3h6"/></svg>
        </button>
        <div id="header-contact" class="header-panel header-contact" hidden>
          <a href="https://t.me/EmiliyaT" target="_blank" rel="noopener" class="header-panel-link">Telegram</a>
          <a href="${MAX_LINK}" target="_blank" rel="noopener" class="header-panel-link">MAX</a>
        </div>
      </div>
    </header>
  `;

  const footer = `
    <footer>
      <div class="footer-logo">Emi Hortis</div>
      <div class="contact-menu footer-cta-wrap">
        <button class="footer-cta" onclick="toggleContactMenu(this)">Написать</button>
        <div class="contact-dropdown">
          <a href="https://t.me/EmiliyaT" target="_blank">Telegram</a>
          <a href="${MAX_LINK}" target="_blank">MAX</a>
        </div>
      </div>
      <div class="footer-sub" style="margin-bottom: 12px;">Социальные сети</div>
      <div id="contacts" class="footer-links">
        <a href="https://t.me/EmiliaHortis" target="_blank" class="footer-icon">
          <img src="https://cdn.simpleicons.org/telegram/4a7c59" alt="Telegram" onerror="this.outerHTML='Telegram'">
          <span>Telegram<br>канал</span>
        </a>
        <a href="https://www.instagram.com/emi_hortis" target="_blank" class="footer-icon">
          <img src="https://cdn.simpleicons.org/instagram/4a7c59" alt="Instagram" onerror="this.outerHTML='Instagram'">
          <span>Instagram</span>
        </a>
        <a id="footer-vk-link" href="https://vk.ru/emiliahortis" target="_blank" class="footer-icon">
          <img src="https://cdn.simpleicons.org/vk/4a7c59" alt="VK" onerror="this.outerHTML='VK'">
          <span>VK</span>
        </a>
      </div>
      <div class="footer-sub" style="margin-top: 16px; margin-bottom: 12px;">Москва</div>
      <div class="footer-copy">© 2026 <span class="brand-wordmark">Emi Hortis</span></div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);

  const vkLink = document.getElementById('footer-vk-link');
  const mobileLayout = window.matchMedia('(max-width: 768px)');
  const desktopVkUrl = vkLink.href;
  function updateVkLink({ matches }) {
    vkLink.href = matches ? 'https://vk.ru/emihortis' : desktopVkUrl;
  }
  updateVkLink(mobileLayout);
  mobileLayout.addEventListener?.('change', updateVkLink);

  const siteHeader = document.querySelector('.site-header');
  const searchInput = siteHeader.querySelector('#header-search input');
  const searchStatus = siteHeader.querySelector('.search-status');
  const searchResults = siteHeader.querySelector('.search-results');
  let openButton;

  function panelFor(button) {
    return document.getElementById(button.getAttribute('aria-controls'));
  }

  function closePanel(restoreFocus = false) {
    if (!openButton) return;
    panelFor(openButton).hidden = true;
    openButton.setAttribute('aria-expanded', 'false');
    if (restoreFocus) openButton.focus();
    openButton = null;
  }

  siteHeader.addEventListener('click', event => {
    const button = event.target.closest('.header-button');
    if (!button) {
      if (event.target.closest('.header-panel a')) closePanel();
      return;
    }
    const alreadyOpen = button === openButton;
    closePanel();
    if (alreadyOpen) return;

    const panel = panelFor(button);
    panel.hidden = false;
    button.setAttribute('aria-expanded', 'true');
    openButton = button;
    if (panel.contains(searchInput)) searchInput.focus();
  });

  document.addEventListener('click', event => {
    if (!siteHeader.contains(event.target)) closePanel();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && openButton) {
      event.preventDefault();
      closePanel(true);
    }
  });

  const categoryNames = {
    soap: 'мыло', face: 'косметика для лица', body: 'косметика для тела',
    hair: 'для волос', tea: 'чай', set: 'набор'
  };
  const normalize = value => String(value ?? '').toLocaleLowerCase('ru').replace(/ё/g, 'е');
  const products = typeof PRODUCTS === 'undefined' ? [] : PRODUCTS;
  const searchIndex = products.map(product => ({
    product,
    name: normalize(product.name),
    text: normalize([product.name, categoryNames[product.category], product.description].join(' '))
  }));

  searchInput.addEventListener('input', () => {
    const words = normalize(searchInput.value).match(/[\p{L}\p{N}]+/gu) || [];
    searchResults.replaceChildren();
    searchStatus.textContent = '';
    if (!words.length) return;

    const nameMatches = [];
    const detailMatches = [];
    for (const entry of searchIndex) {
      if (words.every(word => entry.name.includes(word))) nameMatches.push(entry);
      else if (words.every(word => entry.text.includes(word))) detailMatches.push(entry);
    }

    for (const { product } of [...nameMatches, ...detailMatches]) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.className = 'header-panel-link';
      link.href = `product.html?id=${encodeURIComponent(product.id)}`;
      link.textContent = product.name;
      item.append(link);
      searchResults.append(item);
    }
    if (!searchResults.childElementCount) {
      searchStatus.textContent = searchIndex.length ? 'Ничего не найдено' : 'Поиск временно недоступен';
    }
  });

  searchInput.addEventListener('keydown', event => {
    const firstResult = searchResults.querySelector('a');
    if (event.key === 'Enter' && firstResult) firstResult.click();
  });
})();
