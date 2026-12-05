import '@fontsource-variable/inter';
import './globals.css';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: 'Mạch Nghề — Giữ nhịp sống di sản làng nghề Việt',
  description:
    'Mạch Nghề – dự án cộng đồng kết nối thế hệ trẻ với tinh hoa thủ công truyền thống qua câu chuyện làng nghề, workshop cùng nghệ nhân và cuộc thi sáng tạo.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    title: 'Mạch Nghề — Làng nghề Việt Nam',
    description: 'Giữ nhịp sống di sản, nối dài mạch nguồn làng nghề Việt.',
    images: ['/images/hanoi-street.jpg'],
  },
};

export const viewport = { themeColor: '#032448' };

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
