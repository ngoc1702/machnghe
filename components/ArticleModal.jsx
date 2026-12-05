'use client';

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { getArticle } from '@/lib/data';

const ModalContext = createContext(() => {});

/** Bọc trang: cung cấp hàm mở modal + render <dialog> đọc bài (có sẵn focus trap, phím Esc, backdrop). */
export function ArticleModalProvider({ children }) {
  const dialogRef = useRef(null);
  const [articleId, setArticleId] = useState(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (articleId && dialog && !dialog.open) dialog.showModal();
  }, [articleId]);

  const { title, sections } = getArticle(articleId);

  return (
    <ModalContext.Provider value={setArticleId}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="modal-title"
        onClose={() => {
          document.body.style.overflow = '';
          setArticleId(null);
        }}
        onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
        className="w-[calc(100%-2rem)] max-w-3xl max-h-[85vh] p-0 border border-light-outline-variant bg-light-surface-container-lowest backdrop:bg-light-primary/60"
      >
        {articleId && (
          <>
            <div className="sticky top-0 flex items-start justify-between gap-gutter-md px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface-container-lowest">
              <h2
                id="modal-title"
                className="font-headline text-headline-md-mobile md:text-headline-md text-light-primary uppercase text-balance"
              >
                {title}
              </h2>
              <button
                type="button"
                aria-label="Đóng bài viết"
                onClick={() => dialogRef.current?.close()}
                className="shrink-0 inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low"
              >
                <X size={22} aria-hidden="true" />
              </button>
            </div>
            <div className="px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
              {sections.map(([heading, text]) => (
                <section key={heading} className="flex flex-col gap-gutter-sm">
                  <h3 className="font-title text-title-lg-mobile md:text-title-lg text-light-primary">{heading}</h3>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">{text}</p>
                </section>
              ))}
            </div>
          </>
        )}
      </dialog>
    </ModalContext.Provider>
  );
}

/** Nút/liên kết mở bài viết. */
export function ReadButton({ id, className = 'link', children }) {
  const open = useContext(ModalContext);
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        document.body.style.overflow = 'hidden';
        open(id);
      }}
    >
      {children}
    </button>
  );
}
