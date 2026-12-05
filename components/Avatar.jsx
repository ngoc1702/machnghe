/** Ảnh đại diện dạng chữ cái đầu (thay cho ảnh chân dung khi chưa có ảnh thật). */
export default function Avatar({ name, className = 'w-8 h-8 text-label-sm' }) {
  const initials = name
    .split(' ')
    .slice(-2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-light-primary-container text-light-on-primary font-label ${className}`}
    >
      {initials}
    </span>
  );
}
