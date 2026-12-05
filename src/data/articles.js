/**
 * Nội dung bài viết "Kho tàng số".
 * Bài chưa có nội dung chi tiết sẽ dùng khung mặc định (DEFAULT_SECTIONS).
 * Khi có CMS/API, chỉ cần thay file này bằng dữ liệu fetch về.
 */

export const DEFAULT_SECTIONS = [
  ['1. Giới thiệu làng nghề', 'Vị trí địa lý, tên gọi và nét khái quát về làng nghề truyền thống.'],
  ['2. Câu chuyện hình thành', 'Nguồn gốc lịch sử và quá trình phát triển qua nhiều thế hệ nghệ nhân.'],
  ['3. Sản phẩm làng nghề', 'Sản phẩm tiêu biểu, nguyên liệu tự nhiên và kỹ thuật chế tác đặc trưng.'],
  ['4. Giá trị và dấu ấn', 'Giá trị văn hóa, đời sống cộng đồng và câu chuyện tiếp nối ngày nay.'],
];

export const ARTICLES = {
  'bai-1': {
    title: 'Tổng quan làng nghề truyền thống Việt Nam',
    sections: [
      [
        '1. Bức tranh chung về làng nghề truyền thống Việt Nam',
        'Việt Nam hiện có hàng nghìn làng nghề phân bố khắp ba miền, gắn liền với điều kiện tự nhiên và nguyên liệu bản địa như đất sét, mây tre, cói, tơ tằm và gỗ.',
      ],
      [
        '2. Vai trò và giá trị đối với văn hóa, kinh tế và cộng đồng',
        'Làng nghề không chỉ tạo sinh kế bền vững cho người dân địa phương mà còn lưu giữ tri thức dân gian, mỹ học truyền thống và bản sắc vùng miền.',
      ],
      [
        '3. Những khó khăn, thách thức trong việc duy trì và phát triển',
        'Sự cạnh tranh của sản phẩm công nghiệp, thiếu hụt lực lượng kế cận và hạn chế trong tiếp cận thị trường số là những rào cản lớn.',
      ],
      [
        '4. Những hướng đi mới trong bảo tồn và phát huy giá trị',
        'Kết hợp du lịch trải nghiệm, số hóa tư liệu văn hóa và cải tiến mẫu mã theo thị hiếu đương đại đang mở ra cơ hội mới.',
      ],
      [
        '5. Vai trò của cộng đồng và thế hệ trẻ',
        'Người trẻ đóng vai trò cầu nối truyền thông, thiết kế và đưa sản phẩm thủ công truyền thống trở lại đời sống hàng ngày.',
      ],
    ],
  },
  'bai-2': { title: 'Làng nghề mỹ nghệ cói Kim Sơn – Ninh Bình' },
  'bai-3': { title: 'Làng nuôi cấy ngọc trai Vân Đồn – Quảng Ninh' },
  'bai-4': { title: 'Làng nón Tây Hồ – Thừa Thiên Huế' },
  'bai-5': { title: 'Làng gốm Bát Tràng – Hà Nội' },
  'bai-6': { title: 'Làng lụa Vạn Phúc – Hà Nội' },
  'bai-7': { title: 'Làng tranh dân gian Đông Hồ – Bắc Ninh' },
};

export function getArticle(id) {
  const article = ARTICLES[id] ?? { title: 'Chi tiết bài viết làng nghề' };
  return { ...article, sections: article.sections ?? DEFAULT_SECTIONS };
}
