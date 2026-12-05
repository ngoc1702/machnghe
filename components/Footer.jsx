import { Globe, Mail, MapPin } from 'lucide-react';
import { NAV } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-light-primary text-light-on-primary">
      <div className="container-page py-gutter-xl lg:py-section flex flex-col gap-gutter-xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-3">
              <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                <rect x="1" y="1" width="34" height="34" stroke="currentColor" strokeWidth="1.5" />
                <path d="M9 26V10L18 19L27 10V26" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
                <circle cx="18" cy="25" r="2.5" fill="#FFDBCF" />
              </svg>
              <span className="font-title text-title-lg-mobile md:text-title-lg uppercase tracking-wide">Mạch Nghề</span>
            </div>
            <p className="font-body text-body-md text-light-on-primary-container max-w-sm">
              Dự án cộng đồng lan tỏa giá trị làng nghề truyền thống Việt Nam đến thế hệ trẻ thông qua tư liệu số,
              workshop trải nghiệm và sáng tạo.
            </p>
          </div>

          <nav className="md:col-span-4 flex flex-col gap-gutter-md" aria-label="Chuyên mục">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary-container">Chuyên mục</span>
            <div className="grid grid-cols-2 gap-gutter-sm font-body text-body-md">
              {NAV.map((n) => (
                <a key={n.href} href={n.href} className="hover:text-light-secondary-container">
                  {n.label}
                </a>
              ))}
            </div>
          </nav>

          <address className="md:col-span-3 not-italic flex flex-col gap-gutter-md">
            <span className="font-label text-label-sm uppercase tracking-wider text-light-secondary-container">Thông tin liên hệ</span>
            <ul className="flex flex-col gap-gutter-sm font-body text-body-md">
              <li className="flex items-center gap-gutter-sm">
                <Mail size={18} className="shrink-0" aria-hidden="true" />
                <a href="mailto:lienhe@machnghe.vn" className="hover:text-light-secondary-container">lienhe@machnghe.vn</a>
              </li>
              <li className="flex items-center gap-gutter-sm">
                <MapPin size={18} className="shrink-0" aria-hidden="true" />
                Hà Nội, Việt Nam
              </li>
              <li className="flex items-center gap-gutter-sm">
                <Globe size={18} className="shrink-0" aria-hidden="true" />
                <a href="https://fb.com/machnghe.duan" target="_blank" rel="noopener noreferrer" className="hover:text-light-secondary-container">
                  fb.com/machnghe.duan
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div className="pt-gutter-lg border-t border-light-on-primary/20 flex flex-col sm:flex-row justify-between gap-gutter-sm font-label text-label-sm text-light-on-primary-container">
          <span>© {new Date().getFullYear()} Dự án Mạch Nghề. Bảo lưu mọi quyền.</span>
          <span>Không chỉ là tìm hiểu · Cùng tham gia, cùng tiếp nối</span>
        </div>
        <p className="font-label text-label-sm text-light-on-primary-container/80">
          Ảnh minh họa: Wikimedia Commons (CC BY-SA, CC0, phạm vi công cộng) và Unsplash. Sẽ thay bằng ảnh của dự án.
        </p>
      </div>
    </footer>
  );
}
