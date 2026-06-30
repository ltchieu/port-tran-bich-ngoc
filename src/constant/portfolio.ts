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
      responsibilities: [
        "Delivered high-quality customer service and product consultation in a retail environment.",
        "Maintained visual merchandising standards in accordance with the company's brand guidelines.",
        "Collaborated with the SNS team to create engaging digital content.",
        "Participated in planning, filming, and producing content for Nitori Vietnam's official social media platforms."
      ],
      competencies: "Retail Operations • Social Media Content Creation • Brand Communication • Customer Service"
    },
    {
      company: "University of Management and Technology (UMT)",
      position: "Communication & Admissions Collaborator",
      responsibilities: [
        "Supported communication and student recruitment campaigns across multiple platforms.",
        "Created digital content for social media and promotional channels.",
        "Assisted in organizing university events, admission programs, and campus tours."
      ],
      competencies: "Marketing Communication • Content Writing • Social Media Management • Event Communication"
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
