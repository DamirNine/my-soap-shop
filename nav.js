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

  const isActive = (p) => page === p ? 'active' : '';

  const catalogPages = ['soap.html','cosmetics.html','teas.html','sets.html'];
  const catalogActive = catalogPages.includes(page) ? 'active' : '';

  const header = `
    <header>
      <a href="index.html" class="logo">
        <span class="logo-title">Emi Hortis</span>
        <span class="logo-sub">С заботой от природы</span>
      </a>
      <nav class="main-nav">
        <a href="index.html" class="nav-link ${isActive('index.html')}">Главная</a>
        <a href="index.html#catalog" class="nav-link ${catalogActive}">Каталог</a>
        <a href="index.html#about" class="nav-link">Обо мне</a>
        <a href="index.html#contacts" class="nav-link">Контакты</a>
        <div class="contact-menu">
          <button class="btn-tg" onclick="toggleContactMenu(this)">Написать</button>
          <div class="contact-dropdown">
            <a href="https://t.me/EmiliyaT" target="_blank">Telegram</a>
            <a href="${MAX_LINK}" target="_blank">MAX</a>
          </div>
        </div>
      </nav>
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
        <a href="https://vk.ru/emiliahortis" target="_blank" class="footer-icon">
          <img src="https://cdn.simpleicons.org/vk/4a7c59" alt="VK" onerror="this.outerHTML='VK'">
          <span>VK</span>
        </a>
      </div>
      <div class="footer-sub" style="margin-top: 16px; margin-bottom: 12px;">Москва</div>
      <div class="footer-copy">© 2026 Emi Hortis</div>
    </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', header);
  document.body.insertAdjacentHTML('beforeend', footer);
})();
