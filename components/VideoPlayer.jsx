'use client';

import { useRef, useState } from 'react';
import { Film, Play } from 'lucide-react';

/**
 * Khối video giới thiệu. Đặt URL thật vào VIDEO_SRC (YouTube embed hoặc file .mp4/.webm).
 * Chưa có URL thì chỉ hiện banner "Đang phát".
 */
const VIDEO_SRC = '';

export default function VideoPlayer({ poster }) {
  const [playing, setPlaying] = useState(false);
  const playBtn = useRef(null);
  const isFile = /\.(mp4|webm)$/i.test(VIDEO_SRC);

  const close = () => {
    setPlaying(false);
    requestAnimationFrame(() => playBtn.current?.focus());
  };

  return (
    <div className="border border-light-outline-variant bg-light-surface-container-lowest p-gutter-sm">
      <div className="relative aspect-video w-full overflow-hidden bg-light-inverse-surface">
        {playing && VIDEO_SRC ? (
          isFile ? (
            <video src={VIDEO_SRC} controls autoPlay className="absolute inset-0 w-full h-full" />
          ) : (
            <iframe
              src={`${VIDEO_SRC}${VIDEO_SRC.includes('?') ? '&' : '?'}autoplay=1`}
              title="Video giới thiệu Mạch Nghề"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 w-full h-full"
            />
          )
        ) : (
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={poster} alt="Nghệ nhân đang nặn gốm thủ công" className="w-full h-full object-cover opacity-90" loading="lazy" />
            <div className="absolute inset-0 bg-light-primary/35 flex flex-col items-center justify-center gap-gutter-md p-gutter-lg">
              <button
                ref={playBtn}
                type="button"
                aria-label="Phát video giới thiệu Mạch Nghề"
                onClick={() => setPlaying(true)}
                className="inline-flex items-center justify-center w-16 h-16 bg-light-secondary text-light-on-secondary rounded-full transition-colors duration-state-change hover:bg-light-primary"
              >
                <Play size={30} fill="currentColor" aria-hidden="true" />
              </button>
              <span className="font-label text-label-lg text-light-on-primary bg-light-primary/85 px-gutter-md py-1.5 text-center">
                Phát video giới thiệu dự án (02:45)
              </span>
            </div>
          </div>
        )}
      </div>
      {playing && (
        <div className="border-t border-light-outline-variant bg-light-surface-container-low px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md">
          <p className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface">
            <Film size={20} className="shrink-0 text-light-secondary" aria-hidden="true" />
            <span>
              Đang phát: <strong>Mạch Nghề — Câu chuyện từ những làng nghề Việt Nam</strong>
            </span>
          </p>
          <button type="button" onClick={close} className="font-label text-label-sm text-light-primary underline shrink-0">
            Đóng trình phát
          </button>
        </div>
      )}
    </div>
  );
}
