/**
 * Khối video giới thiệu.
 * Hiện chỉ hiển thị banner "Đang phát". Khi có video thật, đặt URL vào
 * thuộc tính data-video-src của #video-player (YouTube embed hoặc file .mp4).
 */
export function initVideo() {
  const player = document.getElementById('video-player');
  const playBtn = document.getElementById('play-video-btn');
  const closeBtn = document.getElementById('close-video-btn');
  const banner = document.getElementById('video-player-banner');
  const poster = document.getElementById('video-poster');
  if (!player || !playBtn || !banner) return;

  const src = player.dataset.videoSrc;

  playBtn.addEventListener('click', () => {
    banner.hidden = false;
    if (src && poster) {
      const isFile = /\.(mp4|webm)$/i.test(src);
      const media = document.createElement(isFile ? 'video' : 'iframe');
      media.className = 'absolute inset-0 w-full h-full';
      if (isFile) {
        Object.assign(media, { src, controls: true, autoplay: true });
      } else {
        media.src = `${src}${src.includes('?') ? '&' : '?'}autoplay=1`;
        media.allow = 'autoplay; encrypted-media; picture-in-picture';
        media.allowFullscreen = true;
        media.title = 'Video giới thiệu Mạch Nghề';
      }
      poster.hidden = true;
      poster.after(media);
    }
  });

  closeBtn?.addEventListener('click', () => {
    banner.hidden = true;
    player.querySelector('iframe, video')?.remove();
    if (poster) poster.hidden = false;
    playBtn.focus();
  });
}
