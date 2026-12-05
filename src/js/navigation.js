/**
 * Điều hướng: menu mobile + tự đánh dấu mục đang xem (scrollspy).
 */
export function initNavigation() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  const setMenu = (open) => {
    if (!menuBtn || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng');
    menuBtn.querySelector('.material-symbols-outlined').textContent = open ? 'close' : 'menu';
  };

  menuBtn?.addEventListener('click', () => setMenu(mobileMenu.hidden));
  // Đóng menu sau khi chọn một mục
  mobileMenu?.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenu(false);
  });
  // Tự đóng khi chuyển sang màn hình desktop
  window.matchMedia('(min-width: 1024px)').addEventListener('change', (e) => {
    if (e.matches) setMenu(false);
  });

  initScrollSpy();
}

function initScrollSpy() {
  const links = [...document.querySelectorAll('[data-nav-link]')];
  const ids = [...new Set(links.map((a) => a.getAttribute('href').slice(1)))];
  const sections = ids.map((id) => document.getElementById(id)).filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    links.forEach((a) => {
      const active = a.getAttribute('href') === `#${id}`;
      a.classList.toggle('is-active', active);
      if (active) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px' },
  );

  sections.forEach((s) => observer.observe(s));
}
