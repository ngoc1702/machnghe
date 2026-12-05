/**
 * Toàn bộ nội dung trang. Khi có CMS/API chỉ cần thay file này bằng dữ liệu fetch về.
 * Ảnh nằm trong public/images (thay bằng ảnh thật của dự án khi có).
 */

export const NAV = [
  { href: '#trang-chu', label: 'Trang chủ' },
  { href: '#ve-chung-toi', label: 'Về chúng tôi' },
  { href: '#kho-tang-so', label: 'Kho tàng số' },
  { href: '#hoc-cung-nghe-nhan', label: 'Học cùng nghệ nhân' },
  { href: '#cuoc-thi-sang-tao', label: 'Cuộc thi sáng tạo' },
  { href: '#dong-gop', label: 'Đóng góp' },
  { href: '#phan-hoi', label: 'Phản hồi' },
];

const AUTHOR = 'Thị Minh Ánh Nguyễn';

export const DEFAULT_SECTIONS = [
  ['1. Giới thiệu làng nghề', 'Vị trí địa lý, tên gọi và nét khái quát về làng nghề truyền thống.'],
  ['2. Câu chuyện hình thành', 'Nguồn gốc lịch sử và quá trình phát triển qua nhiều thế hệ nghệ nhân.'],
  ['3. Sản phẩm làng nghề', 'Sản phẩm tiêu biểu, nguyên liệu tự nhiên và kỹ thuật chế tác đặc trưng.'],
  ['4. Giá trị và dấu ấn', 'Giá trị văn hóa, đời sống cộng đồng và câu chuyện tiếp nối ngày nay.'],
];

export const ARTICLES = [
  {
    id: 'bai-1',
    title: 'Tổng quan làng nghề truyền thống Việt Nam',
    image: '/images/hanoi-street.jpg',
    alt: 'Tổng quan làng nghề truyền thống Việt Nam',
    author: AUTHOR,
    date: '2025-11-17',
    dateLabel: '17 thg 11, 2025',
    readTime: 5,
    excerpt:
      'Bức tranh chung về làng nghề Việt Nam, vai trò văn hóa – kinh tế, những khó khăn thách thức và hướng đi mới của thế hệ trẻ...',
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
  {
    id: 'bai-2',
    title: 'Làng nghề mỹ nghệ cói Kim Sơn – Ninh Bình',
    image: '/images/coi-kim-son.jpg',
    alt: 'Làng nghề mỹ nghệ cói Kim Sơn',
    author: AUTHOR,
    date: '2025-11-17',
    dateLabel: '17 thg 11, 2025',
    readTime: 3,
    excerpt:
      'Ít ai ngờ rằng, nơi vốn dĩ là vùng đất hoang ngày trước giờ đây vẫn còn đó một làng nghề cói Kim Sơn...',
    featuredExcerpt:
      'Vùng đất ven biển nổi tiếng với nghề trồng cói và chế tác sản phẩm thủ công mỹ nghệ tinh xảo...',
  },
  {
    id: 'bai-3',
    title: 'Làng nuôi cấy ngọc trai Vân Đồn – Quảng Ninh',
    image: '/images/ha-long.jpg',
    alt: 'Làng nuôi cấy ngọc trai Vân Đồn',
    author: AUTHOR,
    date: '2025-11-17',
    dateLabel: '17 thg 11, 2025',
    readTime: 3,
    excerpt:
      'Khoảng 40 năm trước, làng nghề nuôi trai lấy ngọc đầu tiên của vùng Đông Bắc Việt Nam đã hình thành...',
    featuredExcerpt:
      'Làng nghề nuôi trai lấy ngọc đầu tiên của vùng Đông Bắc Việt Nam tại huyện đảo Vân Đồn...',
  },
  {
    id: 'bai-4',
    title: 'Làng nón Tây Hồ – Thừa Thiên Huế',
    image: '/images/non-tay-ho.jpg',
    alt: 'Làng nón Tây Hồ',
    author: AUTHOR,
    date: '2025-11-17',
    dateLabel: '17 thg 11, 2025',
    readTime: 3,
    excerpt:
      'Nằm bên dòng sông Như Ý hiền hòa, làng nón Tây Hồ lưu giữ kỹ thuật chằm nón bài thơ tinh xảo...',
    featuredExcerpt:
      'Nơi lưu giữ kỹ thuật chằm nón bài thơ tinh xảo gắn liền với đời sống văn hóa cố đô Huế...',
  },
  {
    id: 'bai-5',
    title: 'Làng gốm Bát Tràng – Hà Nội',
    image: '/images/bat-trang.jpg',
    alt: 'Làng gốm Bát Tràng',
    author: AUTHOR,
    date: '2025-11-18',
    dateLabel: '18 thg 11, 2025',
    readTime: 4,
    excerpt:
      'Hơn 700 năm bên bờ sông Hồng, làng gốm Bát Tràng nổi danh với những lớp men ngọc, men rạn cổ truyền...',
  },
  {
    id: 'bai-6',
    title: 'Làng lụa Vạn Phúc – Hà Nội',
    image: '/images/lua-van-phuc.jpg',
    alt: 'Làng lụa Vạn Phúc',
    author: AUTHOR,
    date: '2025-11-18',
    dateLabel: '18 thg 11, 2025',
    readTime: 3,
    excerpt:
      'Tiếng thoi đưa lách cách suốt hàng thế kỷ đã dệt nên thương hiệu lụa Vạn Phúc mềm mại, óng ả...',
  },
  {
    id: 'bai-7',
    title: 'Làng tranh dân gian Đông Hồ – Bắc Ninh',
    image: '/images/dong-ho.jpg',
    alt: 'Làng tranh dân gian Đông Hồ',
    author: AUTHOR,
    date: '2025-11-18',
    dateLabel: '18 thg 11, 2025',
    readTime: 4,
    excerpt:
      'Trên nền giấy điệp óng ánh sắc vỏ sò, tranh khắc gỗ Đông Hồ phản ánh sinh động tâm hồn Kinh Bắc...',
  },
];

export const getArticle = (id) => {
  const a = ARTICLES.find((x) => x.id === id);
  return { title: a?.title ?? 'Chi tiết bài viết làng nghề', sections: a?.sections ?? DEFAULT_SECTIONS };
};

export const JOIN_CARDS = [
  {
    title: 'Kho tàng số',
    text: 'Đọc 7 bài viết tổng quan về nguồn gốc, sản phẩm tiêu biểu và dấu ấn văn hóa của các làng nghề Việt Nam.',
    image: '/images/dong-ho.jpg',
    alt: 'Tư liệu số về làng nghề',
    href: '#kho-tang-so',
    cta: 'Xem Kho tàng số',
  },
  {
    title: 'Học cùng nghệ nhân',
    text: 'Tham gia 4 hoạt động workshop và các trạm thực hành nghề thủ công trực tiếp cùng nghệ nhân.',
    image: '/images/pottery-wheel.jpg',
    alt: 'Học viên thực hành cùng nghệ nhân',
    href: '#hoc-cung-nghe-nhan',
    cta: 'Đăng ký workshop',
  },
  {
    title: 'Cuộc thi sáng tạo',
    text: 'Biến cảm hứng từ họa tiết, chất liệu truyền thống thành sản phẩm sáng tạo mang dấu ấn thế hệ mới.',
    image: '/images/plates.jpg',
    alt: 'Sản phẩm sáng tạo từ chất liệu truyền thống',
    href: '#cuoc-thi-sang-tao',
    cta: 'Tham gia cuộc thi',
  },
];

export const TEAM = [
  { name: 'Thị Minh Ánh Nguyễn', unit: 'Khoa Truyền thông & Văn hóa đối ngoại', email: 'minhanh@machnghe.vn' },
  { name: 'Nguyễn Hoàng Nam', unit: 'Khoa Công nghệ Thông tin & Hệ thống số', email: 'hoangnam@machnghe.vn' },
  { name: 'Trần Thu Hà', unit: 'Khoa Thiết kế Mỹ thuật ứng dụng', email: 'thuha@machnghe.vn' },
  { name: 'Lê Đức Anh', unit: 'Khoa Di sản & Du lịch văn hóa', email: 'ducanh@machnghe.vn' },
];

export const ACTIVITIES = [
  ['Gặp gỡ & Lắng nghe', 'Nghệ nhân chia sẻ hành trình gắn bó với nghề và những câu chuyện đời sống làng nghề.'],
  ['Khám phá chất liệu', 'Tìm hiểu quy trình tuyển chọn nguyên liệu tự nhiên như sợi cói, lá nón, đất sét và giấy điệp.'],
  ['Thị phạm kỹ thuật', 'Quan sát trực tiếp các công đoạn tinh xảo và trao đổi kỹ thuật cùng người giữ nghề.'],
  ['Các trạm trải nghiệm nghề', 'Trực tiếp thực hành tại 4 trạm thủ công và mang về sản phẩm do chính tay mình tạo nên.'],
];

export const STATIONS = [
  ['Trạm Đan cói Kim Sơn', 'Tết viền và đan đế lót ly thủ công từ sợi cói tự nhiên.'],
  ['Trạm Chuốt gốm Bát Tràng', 'Tạo hình trên bàn xoay và vẽ họa tiết men lam cơ bản.'],
  ['Trạm Chằm nón Tây Hồ', 'Xếp lá, luồn hoa văn bài thơ và khâu mũi chỉ cước.'],
  ['Trạm In tranh Đông Hồ', 'Phết màu tự nhiên lên ván khắc gỗ trên giấy dó quét điệp.'],
];

export const CONTEST_INFO = [
  {
    eyebrow: 'Về cuộc thi',
    title: 'Yêu cầu, hình thức & quy trình',
    items: [
      ['Hình thức:', 'Thiết kế 2D/3D, sản phẩm thủ công cải tiến, bao bì hoặc ấn phẩm truyền thông.'],
      ['Yêu cầu:', 'Nêu rõ làng nghề tham chiếu, câu chuyện văn hóa gốc và tính ứng dụng.'],
      ['Quy trình:', 'Đăng ký thông tin → Nộp hồ sơ ý tưởng → Trình bày trước hội đồng nghệ nhân.'],
    ],
  },
  {
    eyebrow: 'Góc cảm hứng',
    title: 'Bạn có thể bắt đầu từ đâu?',
    items: [
      [null, 'Khai thác họa tiết tranh Đông Hồ, lụa Vạn Phúc, men lam Bát Tràng.'],
      [null, 'Ứng dụng chất liệu bền vững từ sợi cói Kim Sơn, lá nón Tây Hồ, xà cừ Vân Đồn.'],
      [null, 'Kể chuyện làng nghề qua bộ nhận diện mới và thiết kế số tương tác.'],
    ],
  },
];

export const CONTRIBUTIONS = [
  ['Đóng góp nội dung & truyền thông', 'Viết bài, biên dịch, cung cấp tư liệu, ảnh, video hoặc hỗ trợ quảng bá dự án.'],
  ['Thiết kế & phát triển sản phẩm', 'Đề xuất ý tưởng thiết kế, cải tiến sản phẩm mới từ chất liệu và họa tiết truyền thống.'],
  ['Kết nối & hợp tác', 'Kết nối Mạch Nghề với nghệ nhân, làng nghề, cá nhân và đối tác đồng hành.'],
  ['Phản hồi về website', 'Góp ý về giao diện, bố cục, nội dung và trải nghiệm sử dụng website.'],
];

export const TESTIMONIALS = [
  {
    quote:
      'Các bài viết trong Kho tàng số trình bày rất súc tích, dễ đọc. Nhờ đó mình hiểu rõ hơn câu chuyện làng cói Kim Sơn và nón Tây Hồ.',
    name: 'Phạm Minh Thư',
    role: 'Độc giả Kho tàng số',
  },
  {
    quote:
      'Trạm trải nghiệm in tranh Đông Hồ và chuốt gốm Bát Tràng thực sự truyền cảm hứng, giúp mình trân trọng từng công đoạn thủ công.',
    name: 'Nguyễn Quốc Bảo',
    role: 'Tham gia Workshop',
  },
  {
    quote:
      'Góc cảm hứng của Cuộc thi sáng tạo đã giúp nhóm mình định hình ý tưởng kết hợp sợi cói Kim Sơn vào bao bì quà tặng xanh.',
    name: 'Trần Quang Huy',
    role: 'Thí sinh Cuộc thi sáng tạo',
  },
];
