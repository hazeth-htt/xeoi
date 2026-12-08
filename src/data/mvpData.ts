export type PageRoute =
  | { view: 'home' }
  | { view: 'knowledge' }
  | { view: 'guide'; guideId: string }
  | { view: 'symptom'; symptomId: string }
  | { view: 'community' }
  | { view: 'assistant' }
  | { view: 'incidents' }
  | { view: 'saved' }
  | { view: 'profile' };

export interface GuideStep {
  id: string;
  title: string;
  description: string;
  placeholderNote: string;
}

export interface GuideItem {
  id: string;
  topicLabel: string;
  category: string;
  badge: string;
  title: string;
  subtitle: string;
  duration: string;
  safetyNotice: { title: string; body: string };
  prepTitle: string;
  prepBullets: string[];
  completionBanner: { title: string; body: string };
  manualTip: { title: string; body: string };
  steps: GuideStep[];
  relatedSymptomIds: string[];
}

export interface SymptomItem {
  id: string;
  slug: string;
  topicLabel: string;
  title: string;
  shortDesc: string;
  accent: 'amber' | 'sage';
  summary: string;
  questionsForMechanic: string[];
  referenceOptions: { label: string; range: string; note: string }[];
  stopSigns: string[];
}

export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  bike: string;
  category: string;
  createdAt: string;
  title: string;
  content: string;
  likes: number;
  comments: { id: string; author: string; text: string; time: string }[];
}

export interface IncidentEntry {
  id: string;
  date: string;
  title: string;
  bike: string;
  symptomTag: string;
  notes: string;
  status: 'tracking' | 'resolved';
}

export interface RiderProfile {
  signedIn: boolean;
  name: string;
  handle: string;
  bikeModel: string;
  bikeYear: string;
  odometerKm: string;
}

export function getManualInfo(bikeModel: string): { label: string; url: string } {
  const lower = bikeModel.toLowerCase();
  if (lower.includes('yamaha')) {
    return {
      label: 'Tra cứu sách hướng dẫn Yamaha',
      url: 'https://yamaha-motor.com.vn/dich-vu/tai-lieu-huong-dan-su-dung/',
    };
  }
  if (lower.includes('honda')) {
    return {
      label: 'Tra cứu sách hướng dẫn Honda',
      url: 'https://www.honda.com.vn/xe-may/dich-vu-sau-ban-hang/huong-dan-su-dung',
    };
  }
  if (lower.includes('vinfast')) {
    return {
      label: 'Tra cứu tài liệu xe VinFast',
      url: 'https://vinfastauto.com/vn_vi/huong-dan-su-dung-xe-may-dien',
    };
  }
  if (lower.includes('suzuki')) {
    return {
      label: 'Tra cứu sách hướng dẫn Suzuki',
      url: 'https://suzuki.com.vn/dich-vu-xe-may',
    };
  }
  return {
    label: 'Tra cứu sách hướng dẫn theo hãng xe',
    url: 'https://www.google.com/search?q=h%C6%B0%E1%BB%9Bng+d%E1%BA%ABn+s%E1%BB%AD+d%E1%BB%A5ng+xe+m%C3%A1y+ch%C3%ADnh+h%C3%A3ng',
  };
}

export const GUIDES: GuideItem[] = [
  {
    id: 'g01-engine',
    topicLabel: 'Động cơ',
    category: 'Động cơ & Khởi động',
    badge: 'QUAN SÁT AN TOÀN',
    title: 'Quan sát khi xe khó khởi động',
    subtitle: 'Chỉ quan sát bên ngoài để mô tả đúng tình trạng xe — không tự tháo lắp hay sửa chữa.',
    duration: 'Khoảng 4 phút',
    safetyNotice: {
      title: 'Ưu tiên an toàn của bạn',
      body: 'Nếu ngửi thấy mùi xăng, thấy khói hoặc nghe tiếng kim loại lạ, hãy dừng kiểm tra, tắt khóa xe và gọi người có chuyên môn hỗ trợ.',
    },
    prepTitle: 'Chuẩn bị & giới hạn an toàn',
    prepBullets: [
      'Đỗ xe vững nơi thông thoáng; tắt máy và chờ nguội hẳn.',
      'Không chạm phần nóng, dây điện hay chi tiết quay.',
      'Không tự tháo máy, mở nắp làm mát hay chạy thử khi xe đang lỗi.',
    ],
    completionBanner: {
      title: 'Đã hoàn tất 2 bước quan sát.',
      body: 'Lưu ý: việc này chưa xác định được lỗi hay độ an toàn của xe. Hãy giữ lại ghi chú bên trên để trao đổi với thợ.',
    },
    manualTip: {
      title: 'Đọc đúng sách hướng dẫn của xe bạn',
      body: 'Thông số và cách kiểm tra có thể khác nhau giữa từng mẫu xe.',
    },
    steps: [
      {
        id: 'step-1',
        title: '1. Ghi nhận tiếng đề và đèn xe',
        description:
          'Quan sát độ sáng đèn mặt đồng hồ và lắng nghe tiếng đề khi bấm nút (quay khỏe, yếu dần hay chỉ kêu "tạch").',
        placeholderNote: 'Ví dụ: Bấm đề nghe tiếng tạch nhẹ, đèn đồng hồ hơi mờ...',
      },
      {
        id: 'step-2',
        title: '2. Kiểm tra điều kiện khởi động',
        description:
          'Kiểm tra khóa đã bật hẳn, chân chống cạnh đã gạt lên hết và đã bóp đúng tay phanh. Không bấm đề liên tục quá 3–5 giây.',
        placeholderNote: 'Ví dụ: Đã gạt chân chống nghiêng, bóp phanh trái đúng quy định...',
      },
    ],
    relatedSymptomIds: ['kho-khoi-dong', 'de-khong-len'],
  },
  {
    id: 'g02-brakes-tires',
    topicLabel: 'Phanh & Lốp',
    category: 'Phanh & Lốp',
    badge: 'KIỂM TRA NHANH',
    title: 'Quan sát phanh và lốp trước hành trình dài',
    subtitle: 'Kiểm tra trực quan bên ngoài trong 3 phút trước khi chạy đường xa.',
    duration: 'Khoảng 3 phút',
    safetyNotice: {
      title: 'Cảnh báo an toàn phanh & lốp',
      body: 'Nếu tay phanh bóp sát ghi-đông, lốp phồng rộp hoặc thấy đinh găm sâu, tuyệt đối không chạy tiếp ở tốc độ cao.',
    },
    prepTitle: 'Chuẩn bị & giới hạn an toàn',
    prepBullets: [
      'Dựng chân chống giữa ở mặt phẳng đủ ánh sáng.',
      'Không tự rút đinh đang găm trên lốp không săm nếu chưa có dụng cụ vá.',
      'Không chạy thử khi phanh bị hẫng hoặc mất lực bóp.',
    ],
    completionBanner: {
      title: 'Đã hoàn tất 3 bước quan sát phanh & lốp.',
      body: 'Lưu ý: nếu thấy lốp mòn tới vạch báo hoặc có tiếng cọ kim loại, hãy ghé tiệm kiểm tra sớm trước khi đi xa.',
    },
    manualTip: {
      title: 'Áp suất lốp theo từng dòng xe',
      body: 'Thông số PSI chuẩn thường được dán trên tem càng sau hoặc dưới yên xe.',
    },
    steps: [
      {
        id: 'g02-step-1',
        title: '1. Quan sát bề mặt và rãnh lốp',
        description:
          'Xoay bánh từ từ khi dắt xe để tìm vết nứt, vật nhọn hoặc phần gai lốp mòn chạm vạch báo mòn.',
        placeholderNote: 'Ví dụ: Lốp sau còn rãnh tốt, không có vết nứt bên hông...',
      },
      {
        id: 'g02-step-2',
        title: '2. Kiểm tra hành trình tay phanh',
        description:
          'Bóp nhẹ tay phanh trước và sau ở trạng thái đứng yên để cảm nhận độ đàn hồi và điểm ăn phanh.',
        placeholderNote: 'Ví dụ: Phanh trước ăn đều, phanh sau hơi sâu cần tăng thêm...',
      },
      {
        id: 'g02-step-3',
        title: '3. Lắng nghe tiếng cọ khi dắt bộ',
        description:
          'Dắt xe đi bộ vài mét và lắng nghe xem có tiếng rít bất thường từ má phanh hay trục bánh không.',
        placeholderNote: 'Ví dụ: Dắt xe êm, không có tiếng cọ rít...',
      },
    ],
    relatedSymptomIds: ['phanh-keu-rit'],
  },
  {
    id: 'g03-dashboard-lights',
    topicLabel: 'Điện & Đèn',
    category: 'Điện & Đèn báo',
    badge: 'ĐỌC TÍN HIỆU',
    title: 'Đọc đèn báo mặt đồng hồ khi bật khóa',
    subtitle: 'Hiểu ý nghĩa các đèn cảnh báo cơ bản khi mở khóa điện.',
    duration: 'Khoảng 3 phút',
    safetyNotice: {
      title: 'Khi đèn báo lỗi nhấp nháy liên tục',
      body: 'Nếu đèn báo lỗi động cơ (FI) hoặc nhiệt độ nước làm mát sáng đỏ liên tục khi đang chạy, hãy dừng xe sớm và đưa đi kiểm tra.',
    },
    prepTitle: 'Chuẩn bị & giới hạn an toàn',
    prepBullets: [
      'Đỗ xe nơi an toàn, bật khóa sang nấc ON (chưa bấm đề).',
      'Quan sát mặt đồng hồ trong 3–5 giây đầu.',
      'Không tự tháo giắc đọc lỗi hay câu tắt dây điện dưới yên.',
    ],
    completionBanner: {
      title: 'Đã hoàn tất 2 bước quan sát đèn báo.',
      body: 'Nếu đèn FI nháy theo nhịp dài/ngắn, hãy quay một đoạn video ngắn mặt đồng hồ để gửi thợ đối chiếu mã lỗi.',
    },
    manualTip: {
      title: 'Bảng ký hiệu đèn theo mẫu xe',
      body: 'Mỗi dòng xe số, xe ga và Smartkey có ký hiệu đèn báo đặc thù trong sách hướng dẫn.',
    },
    steps: [
      {
        id: 'g03-step-1',
        title: '1. Theo dõi chu trình tự kiểm tra',
        description:
          'Khi mới bật khóa, các đèn báo thường sáng lên rồi tắt dần sau 2–3 giây. Ghi nhận đèn nào vẫn sáng hoặc nhấp nháy.',
        placeholderNote: 'Ví dụ: Đèn FI tắt sau 2 giây, đèn chìa khóa bình thường...',
      },
      {
        id: 'g03-step-2',
        title: '2. Quan sát độ sáng đèn pha & còi',
        description:
          'Bấm thử còi hoặc bật đèn để ước lượng nhanh tình trạng điện bình ở trạng thái tĩnh.',
        placeholderNote: 'Ví dụ: Tiếng còi to rõ, đèn không bị chớp tắt...',
      },
    ],
    relatedSymptomIds: ['de-khong-len'],
  },
];

export const SYMPTOMS: SymptomItem[] = [
  {
    id: 'kho-khoi-dong',
    slug: '/symptoms/kho-khoi-dong',
    topicLabel: 'Động cơ',
    title: 'Xe khó khởi động',
    shortDesc: 'Xe đề nhiều lần mới nổ hoặc dễ tắt máy',
    accent: 'amber',
    summary:
      'Động cơ cần nhiều lần đề mới nổ hoặc dễ tắt máy ngay sau khi nổ, thường xuất hiện vào buổi sáng hoặc sau thời gian dài không chạy.',
    questionsForMechanic: [
      'Với tiếng đề và độ sáng đèn em quan sát được, bình ắc quy còn đủ dòng hay đang yếu?',
      'Bugi và lọc gió đã đến hạn vệ sinh hoặc thay thế chưa?',
      'Hệ thống phun xăng hoặc chế hòa khí có cần kiểm tra áp suất không?',
    ],
    referenceOptions: [
      {
        label: 'Kiểm tra / sạc lại bình ắc quy',
        range: 'Tham khảo ~30k – 80k (hoặc thay mới tùy dòng xe)',
        note: 'Thường ưu tiên kiểm tra đầu tiên nếu tiếng đề yếu và đèn mờ.',
      },
      {
        label: 'Vệ sinh hoặc thay bugi / lọc gió',
        range: 'Tham khảo ~70k – 180k',
        note: 'Phù hợp khi xe chạy lâu chưa bảo dưỡng định kỳ.',
      },
    ],
    stopSigns: [
      'Không giữ nút đề quá 3–5 giây mỗi lần, nghỉ 10 giây giữa các lần đề.',
      'Dừng ngay nếu ngửi thấy mùi xăng nồng quanh khu vực máy.',
    ],
  },
  {
    id: 'de-khong-len',
    slug: '/symptoms/de-khong-len',
    topicLabel: 'Điện & Đề',
    title: 'Bấm đề nhưng xe không nổ',
    shortDesc: 'Bấm nút đề nhưng máy không quay hoặc im lặng',
    accent: 'sage',
    summary:
      'Bấm nút đề nhưng mô-tơ không quay, chỉ nghe tiếng "tạch" nhỏ hoặc im lặng hoàn toàn dù đã bật khóa điện.',
    questionsForMechanic: [
      'Khi bấm đề chỉ nghe tiếng "tạch" thì cần kiểm tra công tắc phanh, rơ-le đề hay ắc quy trước?',
      'Công tắc chân chống cạnh hoặc khóa Smartkey có đang báo lỗi tiếp điểm không?',
      'Có lưu ý an toàn nào khi dắt hoặc đẩy xe tay ga đến tiệm không?',
    ],
    referenceOptions: [
      {
        label: 'Kiểm tra công tắc phanh / chân chống nghiêng',
        range: 'Tham khảo ~50k – 150k',
        note: 'Lỗi tiếp điểm rất phổ biến trên xe tay ga sau khi đi mưa.',
      },
      {
        label: 'Kiểm tra rơ-le đề & dây dẫn bình',
        range: 'Tham khảo ~80k – 220k',
        note: 'Cần thợ đo điện áp thực tế để tránh thay nhầm bộ phận.',
      },
    ],
    stopSigns: [
      'Không bấm đề liên tục khi nghe rơ-le kêu lạch tạch để tránh cháy tiếp điểm.',
      'Nếu mặt đồng hồ tắt hẳn, kiểm tra xem có quên tắt khóa từ tối hôm trước không.',
    ],
  },
  {
    id: 'phanh-keu-rit',
    slug: '/symptoms/phanh-keu-rit',
    topicLabel: 'Phanh & Lốp',
    title: 'Phanh kêu rít khi giảm tốc',
    shortDesc: 'Xuất hiện tiếng rít hoặc sượng nhẹ khi bóp phanh',
    accent: 'amber',
    summary:
      'Xuất hiện tiếng rít hoặc cảm giác sượng nhẹ ở tay phanh khi phanh chậm, đặc biệt sau khi đi qua đường ngập hoặc nhiều bụi cát.',
    questionsForMechanic: [
      'Má phanh còn độ dày an toàn hay đã mòn tới phần kim loại?',
      'Đĩa phanh hoặc tang trống có cần vệ sinh bụi bẩn / đánh bóng nhẹ không?',
    ],
    referenceOptions: [
      {
        label: 'Vệ sinh cụm phanh & xịt sạch bụi',
        range: 'Tham khảo ~30k – 60k',
        note: 'Xử lý nhanh nếu má phanh còn dày, chỉ bám bùn cát.',
      },
      {
        label: 'Thay má phanh đúng mã xe',
        range: 'Tham khảo ~90k – 220k',
        note: 'Nên thay sớm nếu má đã mòn sát để tránh xước đĩa phanh.',
      },
    ],
    stopSigns: [
      'Nếu tay phanh bị hẫng hoặc bóp sát ghi-đông không ăn, không tiếp tục chạy xe.',
    ],
  },
];

export const INITIAL_COMMUNITY_POSTS: CommunityPost[] = [
  {
    id: 'post-1',
    author: 'Minh Khôi',
    avatar: 'MK',
    bike: 'Honda Vision 2022',
    category: 'Ắc quy & Đề',
    createdAt: '2 giờ trước',
    title: 'Sáng đi học bấm đề chỉ nghe "tạch tạch", hóa ra do quên tắt khóa Smartkey tối qua',
    content:
      'Mình dựng xe ở bãi ký túc xá, vội lên phòng mà chưa xoay núm về OFF hẳn. Sáng ra đề nghe tạch tạch, đèn mặt đồng hồ mờ. Mình dừng đề luôn, nhờ bảo vệ kích bình giúp rồi ghé tiệm đo lại dòng sạc. Bài học nhỏ cho anh em đi xe khóa núm: nhớ nghe tiếng bíp xác nhận đã khóa nhé!',
    likes: 18,
    comments: [
      {
        id: 'c1',
        author: 'Thu Hà',
        text: 'Mình cũng từng bị y chang luôn, may mà đọc hướng dẫn không cố đề liên tục nên bình vẫn cứu được.',
        time: '1 giờ trước',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'Tuấn Anh',
    avatar: 'TA',
    bike: 'Yamaha Sirius FI',
    category: 'Kinh nghiệm đi mưa',
    createdAt: 'Hôm qua',
    title: 'Sau trận mưa ngập nhẹ, công tắc chân chống bị ẩm làm xe đề không lên',
    content:
      'Đi mưa về hôm sau xe nhất quyết không nổ dù đèn pha vẫn sáng trưng. Khi mang ra tiệm, chú thợ chỉ xịt vệ sinh lại công tắc chân chống nghiêng bị bùn kẹt là hết. Chia sẻ lại để mọi người đỡ hoảng nếu gặp ca tương tự.',
    likes: 24,
    comments: [],
  },
  {
    id: 'post-3',
    author: 'Lan Phương',
    avatar: 'LP',
    bike: 'Honda Lead 2021',
    category: 'Bảo dưỡng định kỳ',
    createdAt: '3 ngày trước',
    title: 'Ghi chú lại các mốc km cơ bản giúp sinh viên đỡ bị "vẽ bệnh" ở tiệm lạ',
    content:
      'Từ ngày ghi chép lại ngày thay nhớt, lọc gió và tình trạng bugi vào mục Sự cố của tôi, mỗi lần vào tiệm mình đưa danh sách cho thợ xem rất chủ động, không bị thay trùng linh tinh.',
    likes: 31,
    comments: [
      {
        id: 'c2',
        author: 'Hoàng Nam',
        text: 'Quá chuẩn luôn, cứ có nhật ký rõ ràng là nói chuyện với thợ tự tin hẳn.',
        time: '2 ngày trước',
      },
    ],
  },
];

export const INITIAL_INCIDENTS: IncidentEntry[] = [
  {
    id: 'inc-1',
    date: '2026-12-06',
    title: 'Buổi sáng đề hơi dai 2–3 giây mới nổ',
    bike: 'Honda Vision 2022',
    symptomTag: 'Khó khởi động',
    notes: 'Đèn mặt đồng hồ vẫn sáng bình thường, tiếng đề hơi chậm vào sáng lạnh.',
    status: 'tracking',
  },
  {
    id: 'inc-2',
    date: '2026-11-21',
    title: 'Phanh sau kêu rít sau khi đi mưa',
    bike: 'Honda Vision 2022',
    symptomTag: 'Phanh & Lốp',
    notes: 'Đã mang ra tiệm xịt vệ sinh bụi cát trong tang trống, hết kêu hoàn toàn.',
    status: 'resolved',
  },
];

export const DEFAULT_PROFILE: RiderProfile = {
  signedIn: false,
  name: 'Bạn đồng hành mới',
  handle: 'guest_local',
  bikeModel: 'Honda Vision 110cc',
  bikeYear: '2022',
  odometerKm: '18.400 km',
};
