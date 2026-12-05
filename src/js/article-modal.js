import { getArticle } from '../data/articles.js';

/**
 * Modal đọc bài viết "Kho tàng số" — dùng <dialog> gốc của trình duyệt
 * (tự có focus trap, phím Esc, backdrop).
 */
export function initArticleModal() {
  const dialog = document.getElementById('article-modal');
  if (!dialog) return;

  const titleEl = dialog.querySelector('#modal-title');
  const bodyEl = dialog.querySelector('#modal-body');

  const open = (id) => {
    const { title, sections } = getArticle(id);
    titleEl.textContent = title;
    bodyEl.replaceChildren(
      ...sections.map(([heading, text]) => {
        const wrap = document.createElement('section');
        wrap.className = 'flex flex-col gap-gutter-sm';
        const h = document.createElement('h3');
        h.className = 'font-title text-title-lg-mobile md:text-title-lg text-light-primary';
        h.textContent = heading;
        const p = document.createElement('p');
        p.className = 'font-body text-body-lg text-light-on-surface-variant text-pretty';
        p.textContent = text;
        wrap.append(h, p);
        return wrap;
      }),
    );
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  };

  // Event delegation: mọi nút có data-article đều mở modal
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-article]');
    if (trigger) {
      e.preventDefault();
      open(trigger.dataset.article);
    }
  });

  dialog.querySelector('[data-close-modal]')?.addEventListener('click', () => dialog.close());
  // Bấm ra ngoài khung nội dung để đóng
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
  });
}
