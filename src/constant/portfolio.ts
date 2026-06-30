import { PortfolioData } from "@/model/portfolio";

export const PORTFOLIO_DATA: PortfolioData = {
  navItems: [
    { label: "About me", href: "#about" },
    { label: "Achievements", href: "#achievements" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" }
  ],
  about: {
    title: "About me",
    indexStr: "02",
    bio: "Xin chào, mình là Trần Bích Ngọc (Jenly), sinh viên ngành Truyền thông Đa phương tiện tại Trường Đại học Quản lý và Công nghệ TP.HCM (UMT). Trong suốt hành trình đại học, mình lựa chọn bước ra khỏi vùng an toàn để trải nghiệm nhiều vai trò khác nhau: từ Content Creator, Event Organizer, MC, Student Leader, Researcher đến Student Ambassador. Mình tin rằng truyền thông không chỉ là tạo ra nội dung đẹp, mà còn là khả năng kết nối con người, lan tỏa giá trị và tạo ra những thay đổi tích cực cho cộng đồng."
  },
  objective: {
    title: "Mục tiêu nghề nghiệp",
    indexStr: "02",
    text: "Mục tiêu của mình là trở thành một Communication & PR Professional, đồng thời tiếp tục theo đuổi con đường giảng dạy và sáng tạo nội dung trong tương lai."
  },
  projects: [
    {
      title: "PRCA APAC Awards 2026",
      role: "Student Representative / Finalist",
      description: "Lọt vào vòng Chung kết giải thưởng PR danh giá khu vực châu Á - Thái Bình Dương (PRCA APAC Awards 2026), khẳng định năng lực truyền thông chuyên nghiệp cấp quốc tế.",
      tags: ["Public Relations", "APAC Awards", "Media Strategy"],
      indexStr: "03"
    },
    {
      title: "Chiến dịch CSR HEINEKEN",
      role: "Team Leader & Communication Strategist",
      description: "Nghiên cứu sáng kiến phát triển bền vững của HEINEKEN, xây dựng khung nghiên cứu, phát hiện thách thức truyền thông và đề xuất giải pháp chiến lược.",
      tags: ["CSR", "Research", "Team Leadership"],
      indexStr: "03"
    },
    {
      title: "Ecommerce Passport 2026",
      role: "Đại sứ Toàn năng (Student Ambassador)",
      description: "Đại diện quảng bá, kết nối hoạt động thương mại điện tử, đồng thời lan tỏa kiến thức công nghệ và kinh doanh kỹ thuật số đến cộng đồng sinh viên.",
      tags: ["Ambassador", "Ecommerce", "Digital Marketing"],
      indexStr: "03"
    }
  ],
  contact: {
    title: "Liên hệ",
    indexStr: "04",
    email: "bichngoc.tran@student.umt.edu.vn",
    phone: "+84 (0) 90 987 6543",
    address: "TP. Hồ Chí Minh, Việt Nam",
    socials: [
      { name: "Facebook", url: "https://www.facebook.com/be.seen.1800/", icon: "fa-brands fa-facebook-f" },
      { name: "LinkedIn", url: "https://linkedin.com", icon: "fa-brands fa-linkedin-in" },
      { name: "Instagram", url: "https://instagram.com", icon: "fa-brands fa-instagram" }
    ]
  }
};

export const EXTRA_PORTFOLIO_DATA = {
  name: "TRẦN BÍCH NGỌC",
  englishName: "Jenly",
  subtitle: "Communication • Public Relations • Event • Content Creator",
  duration: "Personal Portfolio | 2021 – 2026",
  keyNumbers: [
    { value: "20+", label: "Awards & Scholarships" },
    { value: "10+", label: "Events as MC" },
    { value: "30+", label: "Events Organized" },
    { value: "10+", label: "Academic Competitions" },
    { value: "15+", label: "Volunteer Activities" },
    { value: "50+", label: "Media & Communication Projects" }
  ],
  achievements: {
    "2026": [
      "Chung kết PRCA APAC Awards 2026",
      "TOP 20 Chung cuộc Cuộc thi Khởi nghiệp Công nghệ TECHSEED 2025 (Đội thi: FLOODGUARD)",
      "Đại sứ Toàn năng Ecommerce Passport 2026",
      "Đại sứ Sinh viên Teach For Vietnam 2026",
      "Giải Nhì cuộc thi \"Ý tưởng Nghiên cứu Khoa học Sinh viên 2025–2026\""
    ],
    "2025": [
      "Giải \"Yêu thích nhất\" cuộc thi Đại sứ Văn hóa đọc UMT",
      "Tham gia vòng Chung kết UMT Debate 2025",
      "Giải Nhì bảng A cuộc thi ảnh Through Your Eyes",
      "Giải Nhì bảng B cuộc thi ảnh Through Your Eyes",
      "Giải Chương trình Triển vọng hội thi Thanh Âm Tuổi Trẻ",
      "Giải Chương trình Đặc sắc hội thi Thanh Âm Tuổi Trẻ",
      "Giải Khuyến khích Nghiên cứu Khoa học Sinh viên UMT",
      "Top 300/3000 Galaxy Campus Friends Season 2",
      "Top 300 cuộc thi học tập tư tưởng Hồ Chí Minh",
      "Học bổng kỹ năng 90% - OKR Business",
      "Học bổng khóa Giọng Nói Đẹp (100%)",
      "Học bổng Master Mindset (100%)"
    ],
    "2023": [
      "Giải Nhì Chung kết cuộc thi trực tuyến Tuổi trẻ Long An tự hào truyền thống, khát vọng phát triển"
    ],
    "2022": [
      "Giải Khuyến khích bảng B cuộc thi sáng tác Video Clip quảng bá hình ảnh tỉnh Long An"
    ],
    "2021": [
      "Giải Nhì bảng B cuộc thi Video Clip kỷ niệm 65 năm Hội Liên hiệp Thanh niên Việt Nam",
      "Học bổng Sharing The Dream (SCG)"
    ]
  },
  roles: {
    ambassador: ["Teach For Vietnam", "Ecommerce Passport", "Đại sứ Văn hóa đọc"],
    representative: ["UMT Student's Face", "Đại diện CLB TCE"],
    leadership: ["Head of Communications (03 CLBs)", "Leader CTV Fanpage SMA", "Ban tổ chức nhiều chương trình"]
  },
  workExperience: [
    {
      company: "Nitori Retail Vietnam",
      position: "Retail Staff & SNS Content Creator",
      period: "2025 - 2026",
      summary: "Tư vấn khách hàng, quản lý trưng bày và phối hợp sản xuất nội dung số trên các nền tảng mạng xã hội của Nitori.",
      responsibilities: [
        "Delivered high-quality customer service and product consultation in a retail environment.",
        "Maintained visual merchandising standards in accordance with the company's brand guidelines.",
        "Collaborated with the SNS (Social Networking Service) team to create engaging digital content.",
        "Participated in planning, filming, and producing content for Nitori Vietnam's official social media platforms.",
        "Supported internal communication campaigns and brand marketing activities.",
        "Worked cross-functionally with different departments to enhance customer experience and brand engagement."
      ],
      competencies: "Retail Operations • Social Media Content Creation • Brand Communication • Customer Service • Team Collaboration"
    },
    {
      company: "Đại học UMT (University of Management and Technology)",
      position: "Communication & Admissions Collaborator",
      period: "2024 - 2026",
      summary: "Sáng tạo nội dung, hỗ trợ vận hành các chiến dịch tuyển sinh, chụp ảnh/quay phim và tổ chức sự kiện trường (Campus Tour).",
      responsibilities: [
        "Supported communication and student recruitment campaigns across multiple platforms.",
        "Created digital content for social media and promotional channels.",
        "Assisted in organizing university events, admission programs, and campus tours.",
        "Produced visual content, including photography and videography, for marketing activities.",
        "Collaborated with the Marketing & Admissions Office to strengthen the university's brand presence."
      ],
      competencies: "Marketing Communication • Content Writing • Social Media Management • Event Communication • Public Relations"
    }
  ]
};

export const SKILLS_DATA = [
  "Multimedia Journalism",
  "Digital PR",
  "Social Media Strategy",
  "Copywriting",
  "Video content creation",
  "Storytelling",
  "Facebook, Instagram management",
  "Community Engagement",
];

export const KEY_HIGHLIGHTS_DATA = [
  {
    icon: "fa-solid fa-trophy",
    number: "20+",
    label: "Awards & Scholarships",
    description: "Học bổng Sharing The Dream, học bổng doanh nghiệp OKR Business và các giải thưởng học thuật xuất sắc.",
  },
  {
    icon: "fa-solid fa-microphone",
    number: "10+",
    label: "Events as MC",
    description: "Người dẫn chương trình (MC) tại các talkshow, hội thảo học thuật và sự kiện lớn tại UMT.",
  },
  {
    icon: "fa-solid fa-calendar-check",
    number: "30+",
    label: "Events Organized",
    description: "Tổ chức & điều phối thành công các chương trình Campus Tour, Tiệc Giáng sinh và Ngày hội Xuân.",
  },
  {
    icon: "fa-solid fa-graduation-cap",
    number: "10+",
    label: "Academic Competitions",
    description: "Tham gia các cuộc thi học thuật, nghiên cứu khoa học sinh viên và các giải đấu tranh biện.",
  },
  {
    icon: "fa-solid fa-handshake",
    number: "15+",
    label: "Volunteer Activities",
    description: "Tích cực hoạt động cộng đồng như chiến dịch Mùa hè xanh, Tiếp sức mùa thi và Hiến máu nhân đạo.",
  },
  {
    icon: "fa-solid fa-bullhorn",
    number: "50+",
    label: "Media & Communication Projects",
    description: "Biên tập video recap, sáng tạo nội dung mạng xã hội và triển khai chiến dịch truyền thông đa kênh.",
  },
];

export const JOURNEY_TIMELINE_DATA = [
  {
    year: "2021",
    title: "Scholarship • First Award",
    description: "Nhận học bổng Sharing The Dream (SCG) và đạt giải thưởng video clip đầu tay đầy tự hào.",
    icon: "fa-solid fa-award",
  },
  {
    year: "2022",
    title: "Media Competition",
    description: "Thử thách bản thân tại các cuộc thi truyền thông và sáng tác video clip quảng bá tỉnh nhà.",
    icon: "fa-solid fa-photo-film",
  },
  {
    year: "2023",
    title: "Community Activities",
    description: "Nhiệt huyết cống hiến vì cộng đồng qua chiến dịch hiến máu, cứu hộ SOS Gò Vấp và Tiếp sức mùa thi.",
    icon: "fa-solid fa-handshake-angle",
  },
  {
    year: "2024",
    title: "Communication & Event",
    description: "Quản lý fanpage SMA UMT, trực tiếp điều phối sự kiện Campus Tour và tiệc Hello Rudolph.",
    icon: "fa-solid fa-bullhorn",
  },
  {
    year: "2025",
    title: "Research • Debate • Awards",
    description: "Đột phá học thuật với các đề án Nghiên cứu Khoa học sinh viên UMT, Debate và hàng loạt học bổng kỹ năng cao.",
    icon: "fa-solid fa-graduation-cap",
  },
  {
    year: "2026",
    title: "PRCA APAC Awards • Student Ambassador",
    description: "Vươn mình ra biển lớn với PRCA APAC Awards, đồng thời trở thành Đại sứ Sinh viên quốc gia Teach For Vietnam.",
    icon: "fa-solid fa-globe",
  },
];

export const LEADERSHIP_EXPERIENCE_DATA = [
  {
    id: "tfv",
    name: "Teach For Vietnam 2026",
    role: "Đại sứ Sinh viên Quốc gia",
    outcome: "Lan tỏa thông điệp giáo dục bình đẳng đến hơn 10.000 sinh viên, hỗ trợ tuyển dụng nhân tài và xây dựng các chương trình cộng đồng.",
    category: "ambassador",
    icon: "fa-solid fa-graduation-cap",
    color: "from-blue-600 to-indigo-600"
  },
  {
    id: "ep",
    name: "Ecommerce Passport 2026",
    role: "Đại sứ Toàn năng (Student Ambassador)",
    outcome: "Thúc đẩy kết nối thương mại điện tử sinh viên, dẫn đầu chiến dịch truyền thông kỹ năng số đạt 50.000+ lượt tiếp cận.",
    category: "ambassador",
    icon: "fa-solid fa-passport",
    color: "from-purple-600 to-pink-600"
  },
  {
    id: "vhd",
    name: "Đại sứ Văn hóa đọc UMT",
    role: "Đại sứ Truyền thông & Sáng tạo",
    outcome: "Đạt giải \"Yêu thích nhất\" cuộc thi Đại sứ Văn hóa đọc UMT 2025, quyên góp hơn 500 đầu sách cho thư viện sinh viên.",
    category: "ambassador",
    icon: "fa-solid fa-book-open",
    color: "from-emerald-600 to-teal-600"
  },
  {
    id: "sf",
    name: "UMT Student's Face 2025–2026",
    role: "Gương mặt Đại diện Sinh viên",
    outcome: "Đại diện hình ảnh trường trong các sự kiện tuyển sinh, họp báo và hoạt động ngoại giao quốc tế của nhà trường.",
    category: "representative",
    icon: "fa-solid fa-id-card",
    color: "from-rose-600 to-red-600"
  },
  {
    id: "tce",
    name: "Đại diện CLB TCE (Event & Media)",
    role: "Media Leader & Video Producer",
    outcome: "Sản xuất và hoàn thiện clip recap Ngày Nhà giáo Việt Nam 20/11 đạt hơn 15.000 lượt xem trên các kênh chính thức.",
    category: "representative",
    icon: "fa-solid fa-video",
    color: "from-orange-500 to-red-500"
  },
  {
    id: "comms",
    name: "Head of Communications (03 CLBs)",
    role: "Trưởng ban Truyền thông Câu lạc bộ UMT",
    outcome: "Quản lý đội ngũ 15+ thành viên, tối ưu hóa các kênh truyền thông đạt mức tăng trưởng 200% lượng tương tác.",
    category: "leadership",
    icon: "fa-solid fa-users-gear",
    color: "from-cyan-600 to-blue-600"
  },
  {
    id: "sma",
    name: "Leader CTV Fanpage SMA",
    role: "Content Team Leader & Biên tập viên",
    outcome: "Biên tập hơn 100 bài viết chuyên môn, tăng trưởng lượng người theo dõi fanpage SMA thêm 40% trong nhiệm kỳ.",
    category: "leadership",
    icon: "fa-solid fa-cubes",
    color: "from-pink-500 to-rose-600"
  }
];

export const MEDIA_EXPERIENCE_DATA = [
  {
    id: "ctv_tuyensinh",
    project: "CTV Tuyển sinh - Truyền thông UMT",
    role: "Sáng tạo nội dung & Biên tập viên",
    objective: "Quảng bá hình ảnh UMT, thu hút thí sinh tiềm năng và hỗ trợ truyền thông kỳ tuyển sinh đại học.",
    contribution: "Viết bài định hướng nghề nghiệp, biên tập cẩm nang tuyển sinh và sản xuất nội dung fanpage SMA.",
    outcome: "Đạt hơn 100.000 lượt tiếp cận tự nhiên cho các bài viết chủ chốt, hỗ trợ tư vấn trực tiếp cho 1.000+ học sinh.",
    reflection: "Giúp hoàn thiện kỹ năng copywriting, thấu hiểu tâm lý phụ huynh & học sinh để xây dựng nội dung trúng đích.",
    category: "content",
    icon: "fa-solid fa-pen-nib",
    color: "from-blue-600 to-cyan-500"
  },
  {
    id: "fanpage_sma",
    project: "Fanpage SMA (Khoa Truyền thông & Thiết kế UMT)",
    role: "Content Team Leader",
    objective: "Xây dựng kênh thông tin chính thức của khoa, định vị thương hiệu đào tạo và kết nối sinh viên.",
    contribution: "Quản lý lịch biên tập nội dung, phân công viết bài học thuật và cập nhật hoạt động khoa.",
    outcome: "Lượng tương tác tăng trưởng 40% chỉ trong 6 tháng, định dạng bài viết đa dạng từ Infographic đến Clip ngắn.",
    reflection: "Học được cách quản lý tiến độ nhóm Content và tối ưu hóa hiệu suất viết bài theo định hướng học thuật.",
    category: "content",
    icon: "fa-solid fa-hashtag",
    color: "from-purple-600 to-pink-500"
  },
  {
    id: "beyond_blooms",
    project: "Beyond The Blooms",
    role: "Sáng tạo nội dung & Biên dịch viên",
    objective: "Tạo ra chuỗi nội dung nghệ thuật, cảm hứng sống dành cho độc giả trẻ.",
    contribution: "Viết tản văn, biên dịch các câu chuyện nghệ thuật truyền cảm hứng và thiết kế hình ảnh minh họa đi kèm.",
    outcome: "Tiếp cận 5.000+ độc giả định kỳ, nhận được nhiều phản hồi tích cực từ cộng đồng sáng tạo nghệ thuật.",
    reflection: "Rèn luyện lối viết giàu cảm xúc và phát triển tư duy duy mỹ trong việc kết hợp chữ và ảnh.",
    category: "content",
    icon: "fa-solid fa-feather-pointed",
    color: "from-emerald-600 to-teal-500"
  },
  {
    id: "ceo_editor",
    project: "Kênh Video CEO Tôn Nữ Xuân Quyên",
    role: "Video Editor & Scriptwriter",
    objective: "Xây dựng thương hiệu cá nhân cho nữ CEO trên các nền tảng TikTok & Facebook Reels.",
    contribution: "Lên kịch bản nội dung chia sẻ kinh nghiệm kinh doanh, cắt dựng clip nhịp điệu nhanh và tối ưu hóa hiệu ứng.",
    outcome: "Đạt tổng cộng 1.000.000+ lượt xem toàn kênh, video đạt tỷ lệ giữ chân người xem trung bình trên 60%.",
    reflection: "Nắm bắt xu hướng dựng video ngắn, thấu hiểu tư duy xây dựng thương hiệu cá nhân của doanh nhân.",
    category: "video",
    icon: "fa-solid fa-film",
    color: "from-red-600 to-orange-500"
  },
  {
    id: "recap_20_11",
    project: "Clip Recap Ngày Nhà giáo Việt Nam 20/11",
    role: "Trưởng nhóm Sản xuất Video",
    objective: "Ghi lại những khoảnh khắc tri ân của sinh viên dành cho thầy cô UMT.",
    contribution: "Quay phim trực tiếp sự kiện, phỏng vấn nhanh sinh viên và dựng clip recap trong vòng 24 giờ.",
    outcome: "Video đạt 15.000+ lượt xem trên các kênh chính thức của CLB TCE chỉ sau 2 ngày đăng tải.",
    reflection: "Khả năng làm việc áp lực cao dưới thời gian ngắn (speed-to-market) và tối ưu hóa quy trình làm việc nhóm.",
    category: "video",
    icon: "fa-solid fa-video",
    color: "from-rose-600 to-red-500"
  },
  {
    id: "eyes_photo",
    project: "Triển lãm ảnh Through Your Eyes",
    role: "Nhiếp ảnh gia dự án",
    objective: "Tham gia triển lãm ảnh nghệ thuật thể hiện góc nhìn sinh viên về cuộc sống đô thị.",
    contribution: "Thực hiện bộ ảnh đường phố, căn chỉnh bố cục ánh sáng và xử lý hậu kỳ màu sắc nghệ thuật.",
    outcome: "Đạt giải Nhì bảng A & B cuộc thi ảnh Through Your Eyes, tác phẩm được chọn triển lãm tại sảnh UMT.",
    reflection: "Khám phá thêm khả năng kể chuyện bằng hình ảnh (visual storytelling) mà không cần câu chữ.",
    category: "photography",
    icon: "fa-solid fa-camera",
    color: "from-amber-500 to-orange-600"
  },
  {
    id: "dr_jane",
    project: "Mẫu ảnh ra mắt sách DR.JANE",
    role: "Model & Trợ lý Giám đốc Sáng tạo",
    objective: "Xây dựng bộ ảnh concept nghệ thuật phục vụ chiến dịch quảng bá tác phẩm sách mới.",
    contribution: "Tham gia tạo hình, định hình phong cách thời trang và đề xuất bối cảnh ánh sáng phù hợp concept.",
    outcome: "Bộ ảnh thu hút 20.000+ lượt tương tác trên mạng xã hội, thúc đẩy số lượng đặt trước sách tăng 20%.",
    reflection: "Có thêm kinh nghiệm làm việc trong các dự án thương mại chuyên nghiệp, hiểu quy trình làm việc của studio.",
    category: "photography",
    icon: "fa-solid fa-wand-magic-sparkles",
    color: "from-indigo-600 to-blue-500"
  },
  {
    id: "media_24h",
    project: "Cuộc đua sản xuất Media 24H",
    role: "Team Leader & Producer",
    objective: "Lên ý tưởng và hoàn thiện một sản phẩm truyền thông hoàn chỉnh trong vòng 24 giờ liên tục.",
    contribution: "Dẫn dắt nhóm 5 thành viên, điều phối phân chia kịch bản, quay phim và dựng dựng hậu kỳ.",
    outcome: "Hoàn thành tác phẩm đúng hạn, đạt giải bình chọn cao nhất từ ban giám khảo cuộc thi.",
    reflection: "Rèn luyện tinh thần thép, khả năng phân bổ năng lượng và giữ lửa cho đồng đội khi chạy đua thời gian.",
    category: "projects",
    icon: "fa-solid fa-clock",
    color: "from-pink-600 to-rose-500"
  },
  {
    id: "campaign_hocphan",
    project: "Chiến dịch Truyền thông Học phần",
    role: "Planner & Account Manager",
    objective: "Lập kế hoạch truyền thông tích hợp (IMC) giải quyết các bài toán giả định của doanh nghiệp.",
    contribution: "Nghiên cứu insight khách hàng, đề xuất Big Idea và xây dựng kế hoạch triển khai đa kênh.",
    outcome: "Điểm số xuất sắc toàn khóa học (A+), được giảng viên đánh giá có tính khả thi cao nếu ứng dụng thực tế.",
    reflection: "Hệ thống hóa tư duy chiến lược từ lý thuyết sang ứng dụng thực tiễn trong ngành PR & Communication.",
    category: "projects",
    icon: "fa-solid fa-rectangle-ad",
    color: "from-cyan-600 to-blue-600"
  }
];

export const EVENTS_COMMUNITY_DATA = [
  // === Event Organizer ===
  {
    id: "hello_rudolph",
    name: "Hello Rudolph (Tiệc Giáng sinh UMT)",
    role: "Ban tổ chức chính",
    description: "Lên kế hoạch, điều phối và triển khai chương trình Giáng sinh quy mô toàn trường với hơn 500 sinh viên tham gia.",
    category: "organizer",
    icon: "fa-solid fa-tree",
    accent: "#E11D48",
  },
  {
    id: "greet_meet",
    name: "GREET AND MEET",
    role: "Ban tổ chức & Điều phối chương trình",
    description: "Tổ chức sự kiện giao lưu sinh viên mới, kết nối các khóa học và xây dựng tinh thần đoàn kết trong CLB.",
    category: "organizer",
    icon: "fa-solid fa-people-group",
    accent: "#7C3AED",
  },
  {
    id: "campus_tour",
    name: "Campus Tour UMT",
    role: "Trưởng ban tổ chức",
    description: "Dẫn tour tham quan khuôn viên trường cho phụ huynh và học sinh THPT, giới thiệu cơ sở vật chất và môi trường học tập.",
    category: "organizer",
    icon: "fa-solid fa-map-location-dot",
    accent: "#0EA5E9",
  },
  {
    id: "ngay_hoi_xuan",
    name: "Ngày hội Xuân UMT",
    role: "Ban tổ chức & Truyền thông",
    description: "Phụ trách truyền thông sự kiện và hỗ trợ tổ chức hoạt động đón Tết Nguyên đán tại trường cho sinh viên.",
    category: "organizer",
    icon: "fa-solid fa-fan",
    accent: "#DC2626",
  },
  {
    id: "xu_so_mac_co",
    name: "Xứ sở vùng mắc cỡ",
    role: "Ban tổ chức sự kiện sáng tạo",
    description: "Tham gia tổ chức chương trình nghệ thuật sáng tạo kết hợp teambuilding dành cho sinh viên năm nhất.",
    category: "organizer",
    icon: "fa-solid fa-masks-theater",
    accent: "#F59E0B",
  },
  // === MC ===
  {
    id: "mc_meet_greet",
    name: "Meet & Greet",
    role: "MC / Người dẫn chương trình",
    description: "Dẫn dắt chương trình giao lưu tương tác giữa khách mời và sinh viên, điều phối sân khấu chuyên nghiệp.",
    category: "mc",
    icon: "fa-solid fa-microphone-lines",
    accent: "#8B5CF6",
  },
  {
    id: "mc_gala",
    name: "Gala Thắp sáng ngọn hải đăng",
    role: "MC chính & Biên tập kịch bản",
    description: "Người dẫn chương trình Gala trao giải và tri ân cuối năm, phục vụ hơn 300 khán giả trực tiếp.",
    category: "mc",
    icon: "fa-solid fa-landmark",
    accent: "#0284C7",
  },
  // === Volunteer ===
  {
    id: "hien_mau",
    name: "Hiến máu nhân đạo",
    role: "Tình nguyện viên & Hỗ trợ tổ chức",
    description: "Tham gia và vận động phong trào hiến máu tại UMT, lan tỏa tinh thần tương thân tương ái.",
    category: "volunteer",
    icon: "fa-solid fa-droplet",
    accent: "#DC2626",
  },
  {
    id: "live_well",
    name: "Live Well",
    role: "Tình nguyện viên hoạt động cộng đồng",
    description: "Hỗ trợ chương trình nâng cao nhận thức sức khỏe tinh thần và lối sống lành mạnh cho sinh viên.",
    category: "volunteer",
    icon: "fa-solid fa-heart-pulse",
    accent: "#10B981",
  },
  {
    id: "clean_up",
    name: "CLEAN UP",
    role: "Tình nguyện viên môi trường",
    description: "Tham gia chiến dịch dọn vệ sinh khu phố, nâng cao ý thức bảo vệ môi trường trong cộng đồng.",
    category: "volunteer",
    icon: "fa-solid fa-broom",
    accent: "#059669",
  },
  {
    id: "sos",
    name: "SOS",
    role: "Tình nguyện viên hỗ trợ khẩn cấp",
    description: "Tham gia đội hình hỗ trợ sinh viên gặp khó khăn và các tình huống khẩn cấp trong trường.",
    category: "volunteer",
    icon: "fa-solid fa-life-ring",
    accent: "#EA580C",
  },
  {
    id: "tiep_suc",
    name: "Tiếp sức mùa thi",
    role: "Tình nguyện viên tư vấn & hỗ trợ",
    description: "Hỗ trợ thí sinh và phụ huynh trong mùa thi THPT Quốc gia tại các điểm thi TP.HCM.",
    category: "volunteer",
    icon: "fa-solid fa-hand-holding-heart",
    accent: "#2563EB",
  },
  {
    id: "tuoi_nhu_hoa",
    name: "Tươi Như Hoa",
    role: "Tình nguyện viên dự án xã hội",
    description: "Tham gia chương trình thiện nguyện mang yêu thương đến trẻ em và phụ nữ vùng khó khăn.",
    category: "volunteer",
    icon: "fa-solid fa-seedling",
    accent: "#16A34A",
  },
  {
    id: "darahoa",
    name: "Đarahoa",
    role: "Tình nguyện viên văn hóa cộng đồng",
    description: "Hỗ trợ tổ chức hoạt động giao lưu văn hóa dân tộc, thúc đẩy đa dạng và hòa nhập.",
    category: "volunteer",
    icon: "fa-solid fa-earth-asia",
    accent: "#7C3AED",
  },
  {
    id: "trung_thu",
    name: "Trung thu cho em",
    role: "Tình nguyện viên & Tổ chức sự kiện",
    description: "Mang Tết Trung thu ấm áp đến trẻ em có hoàn cảnh khó khăn với các hoạt động rước đèn và phá cỗ.",
    category: "volunteer",
    icon: "fa-solid fa-moon",
    accent: "#F59E0B",
  },
];

export const ACHIEVEMENTS_DATA = {
  2026: [
    { title: "Chung kết PRCA APAC Awards 2026", icon: "fa-solid fa-globe", featured: true, accent: "#0057FF" },
    { title: "UMT Student's Face 2025–2026", icon: "fa-solid fa-id-card", featured: true, accent: "#8B1C1C" },
    { title: "Đại sứ Toàn năng Ecommerce Passport 2026", icon: "fa-solid fa-passport", featured: true, accent: "#9333EA" },
    { title: "Đại sứ Sinh viên Teach For Vietnam 2026", icon: "fa-solid fa-graduation-cap", featured: true, accent: "#0EA5E9" },
    { title: "Giải Nhì Ý tưởng Nghiên cứu Khoa học Sinh viên 2025–2026", icon: "fa-solid fa-flask", featured: false, accent: "#059669" },
  ],
  2025: [
    { title: "Giải \"Yêu thích nhất\" Đại sứ Văn hóa đọc UMT", icon: "fa-solid fa-book-open", featured: true, accent: "#16A34A" },
    { title: "Chung kết UMT Debate", icon: "fa-solid fa-scale-balanced", featured: false, accent: "#7C3AED" },
    { title: "Giải Nhì bảng A Through Your Eyes", icon: "fa-solid fa-camera", featured: false, accent: "#F59E0B" },
    { title: "Giải Nhì bảng B Through Your Eyes", icon: "fa-solid fa-camera-retro", featured: false, accent: "#EA580C" },
    { title: "Giải Chương trình Triển vọng Thanh Âm Tuổi Trẻ", icon: "fa-solid fa-music", featured: false, accent: "#EC4899" },
    { title: "Giải Chương trình Đặc sắc Thanh Âm Tuổi Trẻ", icon: "fa-solid fa-star", featured: false, accent: "#E11D48" },
    { title: "Giải Khuyến khích Nghiên cứu Khoa học Sinh viên", icon: "fa-solid fa-microscope", featured: false, accent: "#0284C7" },
    { title: "Top 300 Galaxy Campus Friends", icon: "fa-solid fa-ranking-star", featured: false, accent: "#7C3AED" },
    { title: "Học bổng OKR Business (90%)", icon: "fa-solid fa-award", featured: true, accent: "#DC2626" },
    { title: "Học bổng Giọng Nói Đẹp (100%)", icon: "fa-solid fa-microphone", featured: false, accent: "#8B5CF6" },
    { title: "Học bổng Master Mindset (100%)", icon: "fa-solid fa-brain", featured: false, accent: "#0EA5E9" },
  ],
};

export const NITORI_RESPONSIBILITIES = [
  {
    title: "Retail Operations & Service",
    desc: "Tư vấn sản phẩm và duy trì tiêu chuẩn trưng bày hàng hóa (Visual Merchandising) nghiêm ngặt theo bộ quy chuẩn thương hiệu.",
    highlight: "Visual Merchandising"
  },
  {
    title: "SNS & Content Creation",
    desc: "Phối hợp lên kế hoạch, quay dựng và sản xuất nội dung số cho các nền tảng mạng xã hội chính thức của Nitori Việt Nam.",
    highlight: "mạng xã hội chính thức của Nitori Việt Nam"
  },
  {
    title: "Cross-functional Collaboration",
    desc: "Kết nối liên phòng ban để triển khai chiến dịch truyền thông nội bộ và tối ưu hóa trải nghiệm khách hàng tại điểm bán.",
    highlight: "trải nghiệm khách hàng"
  }
];
