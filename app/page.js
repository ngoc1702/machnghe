import Image from 'next/image';
import { ArrowDown, ArrowRight, MessageCircle, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Avatar from '@/components/Avatar';
import VideoPlayer from '@/components/VideoPlayer';
import Form, { Field } from '@/components/Form';
import { ArticleModalProvider, ReadButton } from '@/components/ArticleModal';
import {
  ACTIVITIES,
  ARTICLES,
  CONTEST_INFO,
  CONTRIBUTIONS,
  JOIN_CARDS,
  STATIONS,
  TEAM,
  TESTIMONIALS,
} from '@/lib/data';

const [OVERVIEW, ...VILLAGES] = ARTICLES;
const FEATURED = VILLAGES.slice(0, 3);

/** Ảnh dùng chung (next/image tối ưu + lazy-load). */
function Photo({ src, alt, priority = false, className = '', sizes = '(min-width: 1024px) 50vw, 100vw' }) {
  return (
    <Image src={src} alt={alt} width={1400} height={900} sizes={sizes} priority={priority} className={`w-full h-full object-cover ${className}`} />
  );
}

function CommentCount() {
  return (
    <span className="flex items-center gap-gutter-xs" aria-label="0 bình luận">
      <MessageCircle className="btn-icon" aria-hidden="true" />
      <span className="meta">0</span>
    </span>
  );
}

function SectionHeader({ id, eyebrow, title, children, className = '' }) {
  return (
    <header className={`section-header ${className}`}>
      <div className="flex flex-col gap-gutter-xs">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id} className="section-title">
          {title}
        </h2>
      </div>
      {children}
    </header>
  );
}

function ArticleMeta({ article }) {
  return (
    <div className="author">
      <Avatar name={article.author} />
      <div className="flex flex-col">
        <span className="author-name">{article.author}</span>
        <span className="meta text-light-on-surface-variant">
          <time dateTime={article.date}>{article.dateLabel}</time> · {article.readTime} phút đọc
        </span>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <ArticleModalProvider>
      <a
        href="#noi-dung"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 btn-primary"
      >
        Bỏ qua điều hướng
      </a>
      <Header />

      <main id="noi-dung" className="flex-1">
        {/* ============================== 1. TRANG CHỦ ============================== */}

        {/* 1.1 Hero */}
        <section id="trang-chu" className="section section--lowest hero-bg" aria-labelledby="hero-title">
          <div className="section-inner">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
                <p className="inline-flex items-center gap-3 px-3 py-1.5 border border-light-outline-variant bg-light-surface-container-low">
                  <span className="w-2 h-2 bg-light-secondary inline-block" aria-hidden="true" />
                  <span className="eyebrow eyebrow-plain text-light-on-surface-variant">Dự án bảo tồn &amp; kết nối</span>
                </p>
                <h1 id="hero-title" className="font-display text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
                  Mạch Nghề
                </h1>
                <p className="font-headline text-headline-md-mobile md:text-headline-md text-light-secondary text-balance">
                  Giữ nhịp sống di sản, nối dài mạch nguồn làng nghề Việt.
                </p>
                <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                  Không gian số kết nối thế hệ trẻ với tinh hoa thủ công truyền thống qua câu chuyện làng nghề, trải
                  nghiệm cùng nghệ nhân và sáng tạo đương đại.
                </p>
                <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
                  <a href="#kho-tang-so" className="btn-secondary">
                    Khám phá ngay <ArrowRight className="btn-icon" aria-hidden="true" />
                  </a>
                  <a href="#video-gioi-thieu" className="btn-outline">
                    Xem video giới thiệu
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <figure className="border border-light-outline-variant bg-light-surface-container p-gutter-sm shadow-[10px_10px_0_0] shadow-light-secondary-container">
                  <div className="aspect-video w-full overflow-hidden bg-light-surface-container-high">
                    <Photo src="/images/hanoi-street.jpg" alt="Phố phường Hà Nội – không gian sống của nhiều làng nghề" priority sizes="(min-width: 1024px) 58vw, 100vw" />
                  </div>
                  <figcaption className="pt-gutter-sm flex items-center justify-between gap-gutter-sm text-light-on-surface-variant">
                    <span className="font-label text-label-sm">Tinh hoa thủ công truyền thống Việt Nam</span>
                    <span className="meta shrink-0">01 / MẠCH NGHỀ</span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* 1.2 Video giới thiệu */}
        <section id="video-gioi-thieu" className="section section--surface" aria-labelledby="video-title">
          <div className="section-inner">
            <SectionHeader id="video-title" eyebrow="Video giới thiệu" title="Hành trình tìm về những bàn tay giữ nghề">
              <p className="section-lead">
                Thước phim ngắn ghi lại nhịp sống lao động bền bỉ và câu chuyện tiếp nối tại các làng nghề truyền thống.
              </p>
            </SectionHeader>
            <VideoPlayer poster="/images/pottery-wheel.jpg" />
          </div>
        </section>

        {/* 1.3 Bài nổi bật từ Kho tàng số */}
        <section className="section section--lowest" aria-labelledby="featured-title">
          <div className="section-inner">
            <SectionHeader id="featured-title" eyebrow="Từ kho tàng số" title="Khám phá câu chuyện làng nghề" className="gap-gutter-lg">
              <a href="#kho-tang-so" className="btn-primary shrink-0">
                Khám phá thêm các làng nghề <ArrowRight className="btn-icon" aria-hidden="true" />
              </a>
            </SectionHeader>

            <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
              {FEATURED.map((a) => (
                <article key={a.id} className="card">
                  <div className="card-media aspect-video">
                    <Photo src={a.image} alt={a.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                  </div>
                  <div className="card-body">
                    <div className="flex flex-col gap-gutter-sm">
                      <h3 className="card-title">{a.title}</h3>
                      <p className="card-text">{a.featuredExcerpt}</p>
                    </div>
                    <div className="card-footer">
                      <CommentCount />
                      <ReadButton id={a.id}>Đọc tiếp</ReadButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 1.4 Ba hướng tham gia */}
        <section className="section section--surface" aria-labelledby="join-title">
          <div className="section-inner">
            <header className="max-w-2xl mb-gutter-xl pb-gutter-md border-b border-light-outline-variant">
              <p className="eyebrow mb-gutter-xs">Ba hướng tham gia chính</p>
              <h2 id="join-title" className="section-title">
                Không chỉ là tìm hiểu. Cùng tham gia, cùng tiếp nối
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
              {JOIN_CARDS.map((c) => (
                <article key={c.title} className="card">
                  <div className="card-media aspect-[4/3]">
                    <Photo src={c.image} alt={c.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                  </div>
                  <div className="card-body gap-gutter-lg">
                    <div className="flex flex-col gap-gutter-sm">
                      <h3 className="font-title text-title-lg-mobile md:text-title-lg text-light-primary">{c.title}</h3>
                      <p className="card-text">{c.text}</p>
                    </div>
                    <a href={c.href} className="btn-primary btn-sm self-start">
                      {c.cta} <ArrowRight className="btn-icon" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== 2. VỀ CHÚNG TÔI ============================== */}
        <section id="ve-chung-toi" className="section section--lowest" aria-labelledby="about-title">
          <div className="section-inner flex flex-col gap-gutter-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start pb-gutter-xl border-b border-light-outline-variant">
              <div className="lg:col-span-5 flex flex-col gap-gutter-sm">
                <p className="eyebrow">Về chúng tôi</p>
                <h2 id="about-title" className="section-title">
                  Câu chuyện dự án &amp; Đội ngũ thực hiện
                </h2>
              </div>
              <p className="lg:col-span-7 font-body text-body-lg text-light-on-surface text-pretty">
                <strong>Mạch Nghề</strong> là dự án cộng đồng do nhóm sinh viên khởi xướng nhằm lưu giữ, số hóa và lan tỏa
                giá trị các làng nghề thủ công Việt Nam đến thế hệ trẻ thông qua tư liệu số, workshop trải nghiệm và cuộc
                thi sáng tạo.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-gutter-lg" aria-label="Đội ngũ thực hiện">
              {TEAM.map((m) => (
                <li key={m.email} className="card bg-light-surface">
                  <div className="card-media aspect-square flex items-center justify-center bg-light-surface-container">
                    <Avatar name={m.name} className="w-24 h-24 text-headline-md-mobile md:text-headline-md" />
                  </div>
                  <div className="card-body">
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-title text-title-md-mobile md:text-title-md text-light-primary">{m.name}</h3>
                      <p className="card-text text-balance">{m.unit}</p>
                    </div>
                    <a
                      href={`mailto:${m.email}`}
                      className="pt-gutter-sm border-t border-light-outline-variant flex items-center gap-gutter-xs font-mono text-mono-sm text-light-primary hover:text-light-secondary break-all"
                    >
                      <Mail size={16} className="shrink-0 text-light-on-surface-variant" aria-hidden="true" />
                      {m.email}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ============================== 3. KHO TÀNG SỐ ============================== */}
        <section id="kho-tang-so" className="section section--surface" aria-labelledby="archive-title">
          <div className="section-inner flex flex-col gap-gutter-xl">
            <SectionHeader id="archive-title" eyebrow="Kho tàng số" title="7 bài viết tổng quan & 6 làng nghề tiêu biểu" className="mb-0">
              <p className="section-lead">
                Trình bày tối giản, rõ ràng theo từng bài viết. Bấm “Đọc tiếp” để xem đầy đủ bố cục 4–5 phần của mỗi bài.
              </p>
            </SectionHeader>

            {/* Bài 1: Tổng quan */}
            <article className="card grid grid-cols-1 lg:grid-cols-12">
              <div className="card-media lg:col-span-6 aspect-video lg:aspect-auto lg:min-h-[360px]">
                <Photo src={OVERVIEW.image} alt={OVERVIEW.alt} />
              </div>
              <div className="lg:col-span-6 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
                <div className="flex flex-col gap-gutter-md">
                  <ArticleMeta article={OVERVIEW} />
                  <h3 className="font-headline text-headline-md-mobile md:text-headline-md text-light-primary uppercase text-balance">
                    {OVERVIEW.title}
                  </h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{OVERVIEW.excerpt}</p>
                </div>
                <div className="card-footer">
                  <CommentCount />
                  <ReadButton id={OVERVIEW.id} className="link text-label-lg">
                    Đọc bài viết →
                  </ReadButton>
                </div>
              </div>
            </article>

            {/* 6 bài làng nghề */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 items-stretch gap-gutter-lg">
              {VILLAGES.map((a) => (
                <article key={a.id} className="card">
                  <div className="card-media aspect-video">
                    <Photo src={a.image} alt={a.alt} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                  </div>
                  <div className="card-body">
                    <div className="flex flex-col gap-gutter-sm">
                      <ArticleMeta article={a} />
                      <h3 className="card-title">{a.title}</h3>
                      <p className="card-text">{a.excerpt}</p>
                    </div>
                    <div className="card-footer">
                      <CommentCount />
                      <ReadButton id={a.id}>Đọc tiếp</ReadButton>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ============================== 4. HỌC CÙNG NGHỆ NHÂN ============================== */}
        <section id="hoc-cung-nghe-nhan" className="section section--lowest" aria-labelledby="workshop-title">
          <div className="section-inner flex flex-col gap-gutter-xl">
            <SectionHeader id="workshop-title" eyebrow="Học cùng nghệ nhân" title="Nội dung chương trình: Từ câu chuyện đến trải nghiệm" className="mb-0" />

            {/* 4.1 Bốn hoạt động */}
            <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-stretch gap-gutter-lg">
              {ACTIVITIES.map(([title, text], i) => (
                <li key={title} className="card p-gutter-lg gap-gutter-sm bg-light-surface">
                  <span className="meta text-light-secondary">HOẠT ĐỘNG {String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-title text-title-md-mobile md:text-title-md text-light-primary">{title}</h3>
                  <p className="card-text">{text}</p>
                </li>
              ))}
            </ol>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
              {/* 4.2 Các trạm */}
              <div className="lg:col-span-6">
                <h3 className="block-title">Các trạm trải nghiệm nghề</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  {STATIONS.map(([title, text]) => (
                    <li key={title} className="border border-light-outline-variant bg-light-surface p-gutter-md flex flex-col gap-gutter-xs">
                      <span className="font-title text-title-md-mobile md:text-title-md text-light-primary">{title}</span>
                      <p className="card-text">{text}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4.3 Form đăng ký workshop */}
              <div className="lg:col-span-6 border border-light-outline-variant bg-light-surface p-gutter-lg">
                <h3 className="block-title">Đăng ký tham gia Workshop</h3>
                <Form
                  id="workshop-form"
                  className="flex flex-col gap-gutter-md"
                  success="Đã ghi nhận đăng ký workshop của bạn!"
                  submitLabel="Đăng ký workshop"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <Field id="ws-name" name="name" label="Họ và tên" autoComplete="name" />
                    <Field id="ws-email" name="email" type="email" label="Email liên hệ" autoComplete="email" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <Field id="ws-phone" name="phone" type="tel" label="Số điện thoại" autoComplete="tel" pattern="[0-9+ ]{9,13}" />
                    <Field id="ws-station" name="station" label="Trạm trải nghiệm" options={STATIONS.map(([t]) => t)} />
                  </div>
                </Form>
              </div>
            </div>
          </div>
        </section>

        {/* ============================== 5. CUỘC THI SÁNG TẠO ============================== */}
        <section id="cuoc-thi-sang-tao" className="section section--surface" aria-labelledby="contest-title">
          <div className="section-inner flex flex-col gap-gutter-xl">
            {/* 5.1 Lời mời sáng tạo */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
              <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
                <p className="eyebrow">Lời mời sáng tạo</p>
                <h2 id="contest-title" className="section-title">
                  Cuộc thi Sáng tạo Mạch Nghề
                </h2>
                <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                  Khi họa tiết cổ truyền, chất liệu tự nhiên và kỹ thuật làng nghề bước vào ngôn ngữ thiết kế của thế hệ
                  trẻ — hãy gửi sản phẩm dự thi của bạn.
                </p>
                <a href="#form-cuoc-thi" className="btn-secondary">
                  Đi tới form đăng ký <ArrowDown className="btn-icon" aria-hidden="true" />
                </a>
              </div>
              <div className="lg:col-span-6">
                <div className="border border-light-outline-variant bg-light-surface-container p-gutter-sm">
                  <div className="card-media aspect-video">
                    <Photo src="/images/ceramics.jpg" alt="Mẫu sản phẩm sáng tạo lấy cảm hứng từ làng nghề" />
                  </div>
                </div>
              </div>
            </div>

            {/* 5.2 Về cuộc thi & 5.3 Góc cảm hứng */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {CONTEST_INFO.map((b) => (
                <div key={b.eyebrow} className="card p-gutter-lg gap-gutter-md">
                  <p className="eyebrow">{b.eyebrow}</p>
                  <h3 className="font-title text-title-lg-mobile md:text-title-lg text-light-primary">{b.title}</h3>
                  <ul className="dot-list">
                    {b.items.map(([label, text]) => (
                      <li key={text}>
                        {label && <strong>{label}</strong>} {text}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* 5.4 Form đăng ký dự thi */}
            <div id="form-cuoc-thi" className="border border-light-outline-variant bg-light-surface-container-lowest p-gutter-lg">
              <h3 className="block-title">Đăng ký tham gia Cuộc thi sáng tạo</h3>
              <Form
                id="contest-form"
                className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-end"
                success="Đã ghi nhận hồ sơ đăng ký dự thi của bạn!"
                submitLabel="Gửi đăng ký dự thi"
                statusClass="md:col-span-3"
              >
                <Field id="ct-name" name="name" label="Họ tên / Tên nhóm" autoComplete="name" />
                <Field id="ct-email" name="email" type="email" label="Email liên hệ" autoComplete="email" />
                <Field
                  id="ct-category"
                  name="category"
                  label="Hạng mục"
                  options={['Sản phẩm thủ công cải tiến', 'Thiết kế đồ họa / Bao bì', 'Ấn phẩm truyền thông số']}
                />
                <Field id="ct-idea" name="idea" label="Ý tưởng sơ bộ & làng nghề tham chiếu" minLength={10} className="md:col-span-2" />
              </Form>
            </div>
          </div>
        </section>

        {/* ============================== 6. ĐÓNG GÓP ============================== */}
        <section id="dong-gop" className="section section--lowest" aria-labelledby="contribute-title">
          <div className="section-inner flex flex-col gap-gutter-xl">
            <header className="max-w-3xl pb-gutter-md border-b border-light-outline-variant flex flex-col gap-gutter-xs">
              <p className="eyebrow">Hòm thư đóng góp: Tiếp sức làng nghề</p>
              <h2 id="contribute-title" className="section-title">
                Mỗi đóng góp đều có giá trị. Bạn có thể tiếp sức bằng cách nào?
              </h2>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
              {CONTRIBUTIONS.map(([title, text]) => (
                <article key={title} className="card p-gutter-lg gap-gutter-sm bg-light-surface">
                  <h3 className="font-title text-title-md-mobile md:text-title-md text-light-primary">{title}</h3>
                  <p className="card-text">{text}</p>
                </article>
              ))}
            </div>

            <div className="border border-light-outline-variant bg-light-surface p-gutter-lg">
              <h3 className="block-title">Gửi đóng góp</h3>
              <Form
                id="contribute-form"
                className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-end"
                success="Cảm ơn bạn đã tiếp sức cùng Mạch Nghề!"
                submitLabel="Gửi đóng góp"
                submitClass="btn-secondary"
                statusClass="md:col-span-3"
              >
                <Field id="dg-name" name="name" label="Họ và tên / Tổ chức" autoComplete="name" />
                <Field id="dg-email" name="email" type="email" label="Email liên hệ" autoComplete="email" />
                <Field id="dg-type" name="type" label="Hình thức đóng góp" options={CONTRIBUTIONS.map(([t]) => t)} />
                <Field id="dg-content" name="content" label="Nội dung đóng góp hoặc liên kết tư liệu" minLength={5} className="md:col-span-2" />
              </Form>
            </div>
          </div>
        </section>

        {/* ============================== 7. PHẢN HỒI ============================== */}
        <section id="phan-hoi" className="section section--surface" aria-labelledby="feedback-title">
          <div className="section-inner">
            <SectionHeader id="feedback-title" eyebrow="Phản hồi" title="Một số phản hồi từ cộng đồng" />

            <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
              {TESTIMONIALS.map((t) => (
                <figure key={t.name} className="card p-gutter-lg justify-between gap-gutter-lg">
                  <blockquote className="font-body text-body-lg text-light-on-surface text-pretty">“{t.quote}”</blockquote>
                  <figcaption className="author pt-gutter-md border-t border-light-outline-variant">
                    <Avatar name={t.name} className="w-10 h-10 text-label-lg" />
                    <span className="flex flex-col">
                      <span className="author-name">{t.name}</span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">{t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </ArticleModalProvider>
  );
}
