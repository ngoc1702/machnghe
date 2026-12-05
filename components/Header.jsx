'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV } from '@/lib/data';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('trang-chu');

  // Scrollspy: đánh dấu mục đang xem
  useEffect(() => {
    const sections = NAV.map((n) => document.getElementById(n.href.slice(1))).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Tự đóng menu khi chuyển sang màn hình desktop
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const isActive = (href) => active === href.slice(1);

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant shadow-sm">
      <div className="container-page h-20 flex items-center justify-between gap-gutter-lg">
        <a href="#trang-chu" className="flex items-center gap-3 shrink-0" aria-label="Mạch Nghề – về trang chủ">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="text-light-primary">
            <rect x="1" y="1" width="34" height="34" stroke="currentColor" strokeWidth="1.5" />
            <path d="M9 26V10L18 19L27 10V26" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
            <circle cx="18" cy="25" r="2.5" fill="#994626" />
          </svg>
          <span className="flex flex-col">
            <span className="font-title text-title-lg-mobile md:text-title-lg text-light-primary leading-none tracking-wide uppercase">
              Mạch Nghề
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">Làng nghề Việt Nam</span>
          </span>
        </a>

        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-gutter-lg">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className={`nav-link ${isActive(n.href) ? 'is-active' : ''}`}
              aria-current={isActive(n.href) ? 'true' : undefined}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label={open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant text-light-primary bg-light-surface-container-lowest"
        >
          {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Điều hướng di động"
          className="lg:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className={`mobile-nav-link ${isActive(n.href) ? 'is-active' : ''}`}
                aria-current={isActive(n.href) ? 'true' : undefined}
              >
                {n.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
