export const SITE = {
  name: '山峰傳媒工作室',
  shortName: '山峰傳媒',
  enName: 'FILMARK STUDIO',
  url: 'https://www.filmarkstu.com',
  email: 'filmarkstu@gmail.com',
  phone: '0906-065-823',
  phoneRaw: '+886906065823',
  lineId: '@326ifdrz',
  lineUrl: 'https://line.me/ti/p/@326ifdrz',
  instagramUrl: 'https://www.instagram.com/filmarkstu/',
  youtubeUrl: 'https://www.youtube.com/channel/UCLRBnemTMJPblmiH4HGPYcA',
  address: '407 臺中市西屯區福中里中工二路 190 號 13 樓',
  taxId: '95322311',
  ogImage: '/images/showreel-poster.jpg',
  description:
    '山峰傳媒工作室常駐臺北與臺中，服務臺北、臺中、嘉義及全臺各地。提供大學研究計畫與企業形象影片製作、公部門活動紀錄、音樂會攝影錄影與平面攝影。',
};

export const SHOWREEL = {
  videoDesktop: '/videos/showreel-1080p.mp4',
  videoMobile: '/videos/showreel-720p.mp4',
  poster: '/images/showreel-poster.jpg',
  title: '山峰傳媒工作室｜年度短片作品集錦',
  description: '山峰傳媒工作室年度影像作品集錦，涵蓋劇情短片、大學研究計畫形象、音樂廳錄影與空拍紀實。',
  uploadDate: '2026-07-08',
  durationIso: 'PT17S',
};

export type VideoCategory =
  | '大學與研究計畫'
  | '公部門與公益紀錄'
  | '劇情短片創作';

export interface VideoProject {
  id: string;
  title: string;
  category: VideoCategory;
  badge?: string;
  year: string;
  uploadDate: string;
  featured?: boolean;
  thumbQuality?: 'maxresdefault' | 'hqdefault';
  cropStyle?: 'none' | 'mild' | 'cinema';
}

export const VIDEO_PROJECTS: VideoProject[] = [
  // 首頁與作品頁頂部精選代表作（僅收錄畫面最精緻、具代表性的作品）
  {
    id: '9pj2l4OzmXE',
    title: '水湳藝術公園｜公園裡的美麗情懷',
    category: '劇情短片創作',
    badge: '首獎',
    year: '2024',
    uploadDate: '2024-02-26',
    featured: true,
    thumbQuality: 'maxresdefault',
  },
  {
    id: '5F_rt7kPKI8',
    title: 'TBIC 2026 研討會活動紀錄',
    category: '大學與研究計畫',
    year: '2026',
    uploadDate: '2026-03-15',
    featured: true,
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'jHmpVzPk-Gg',
    title: '國立嘉義大學 UI GreenMetric 永續校園形象片',
    category: '大學與研究計畫',
    year: '2026',
    uploadDate: '2026-07-08',
    featured: true,
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'y_rbaTEu7Fc',
    title: '更長的路｜36 小時影像不停拍',
    category: '劇情短片創作',
    badge: '入圍',
    year: '2024',
    uploadDate: '2025-02-19',
    featured: true,
    thumbQuality: 'maxresdefault',
    cropStyle: 'mild',
  },

  // 歷年完整專案作品（收錄於影片作品頁下方專區）
  {
    id: 'jRM3Cs1rW0E',
    title: '微電影《追尋回聲》',
    category: '劇情短片創作',
    year: '2024',
    uploadDate: '2024-06-13',
    thumbQuality: 'maxresdefault',
    cropStyle: 'cinema',
  },
  {
    id: 'kZ4_FSWjYEo',
    title: '嘉義巡禮｜森林五感體驗',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-13',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'id9q_QvKGOo',
    title: '嘉義巡禮｜綠色能源',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-13',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'H0fXh41fGoE',
    title: '36 技走為上策｜工藝手路之旅',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-03-18',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'y7-AKBxnkeY',
    title: '咖啡後製困境及解決方法',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-03-05',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'd8BKqMPvMpA',
    title: '嘉義巡禮｜民雄歷史文化與產業',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-13',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'iLowcQ-yloc',
    title: '食農教育巡禮',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-10',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'lNmcpGh19XI',
    title: '木都嘉義',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-01',
    thumbQuality: 'maxresdefault',
  },
  {
    id: '0KxIn2CHf_A',
    title: '好美里',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-01-28',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'drqkRJItBLM',
    title: '里美步道',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-01-26',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'iq87F95knHo',
    title: '慈濟大專青年營｜營隊活動紀錄',
    category: '公部門與公益紀錄',
    year: '2025',
    uploadDate: '2025-02-05',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'oEqyv6oiFyA',
    title: '嘉義市家庭教育中心｜新婚教育工作坊',
    category: '公部門與公益紀錄',
    year: '2024',
    uploadDate: '2024-02-21',
    thumbQuality: 'hqdefault',
  },
  {
    id: 's4RFzfWPnkA',
    title: '嘉義市家庭教育中心｜多元社區女力圈',
    category: '公部門與公益紀錄',
    year: '2024',
    uploadDate: '2024-02-21',
    thumbQuality: 'hqdefault',
  },
  {
    id: 'Cai_fz5KW74',
    title: '台北市和平扶輪社｜嘉義腦麻協會公益紀錄',
    category: '公部門與公益紀錄',
    year: '2024',
    uploadDate: '2024-02-21',
    thumbQuality: 'hqdefault',
  },
  {
    id: '3esWl3u7zGI',
    title: '微電影《回家》',
    category: '劇情短片創作',
    year: '2025',
    uploadDate: '2025-01-25',
    thumbQuality: 'maxresdefault',
  },
  {
    id: 'UvGWrSoF4kA',
    title: '微電影《胖丁的逆襲》',
    category: '劇情短片創作',
    year: '2025',
    uploadDate: '2025-02-18',
    thumbQuality: 'maxresdefault',
  },
];

export const SELECTED_INSTITUTIONS = [
  '國立嘉義大學',
  '嘉義市政府文化局',
  '嘉義市政府衛生局',
  'AKIRA-SEIKI 捷力精機',
  '智邦公益館',
  '台北市和平扶輪社',
  '嘉義市家庭教育中心',
  '嘉義市攝影學會',
  'TBIC 2026 研討會',
];

export const PROCESS_STEPS = [
  { step: '01', title: '需求討論與報價', desc: '了解拍攝目的、日期與預算，提供清楚報價。' },
  { step: '02', title: '簽約與拍攝規劃', desc: '確認腳本方向、拍攝時程與交付規格。' },
  { step: '03', title: '現場專業拍攝', desc: '多機 4K 攝錄、現場燈光、提詞器與即時無線監看。' },
  { step: '04', title: '初剪線上審片', desc: '提供雲端審片連結，方便團隊檢視討論。' },
  { step: '05', title: '細部修改調色', desc: '依回饋精修字幕、節奏、色彩與聲音平衡。' },
  { step: '06', title: '成品交付與核銷', desc: '交付高畫質成片，配合學校、公部門與企業核銷流程。' },
];

export const EQUIPMENT_CATEGORIES = [
  {
    category: '電影攝影機與錄影機身',
    items: [
      'SONY FX5 電影攝影機（Netflix 認證電影機，支援 RAW 格式錄製，具高動態範圍與豐富後期調色空間）',
      'SONY A7S III',
      'SONY A7 IV',
    ],
  },
  {
    category: 'SONY 原廠鏡頭群',
    items: [
      'SONY FE 50mm F1.4 GM',
      'SONY FE 70-200mm F4 G OSS II',
      'SONY FE 24-105mm F4 G',
    ],
  },
  {
    category: '特色輔助設備（訪談與即時監看）',
    items: [
      'Desview T12S 鏡頭前專業提詞器（讓受訪者從容表達、自然看鏡頭）',
      'HOLLYLAND Mars M1 無線監看螢幕（客戶現場同步確認構圖與畫面）',
      'IFOOTAGE Shark Slider Nano 精密電動滑軌',
      'DJI Mavic 3 專業空拍機',
    ],
  },
  {
    category: '影視燈光系統',
    items: [
      'Aputure Amaran 200x S（兩盞）',
      'Aputure Amaran 60x S',
      'Aputure Light Dome 90 / Light Dome Mini III 柔光罩',
      'C-STAND 專業燈架',
    ],
  },
  {
    category: '收音與穩定設備',
    items: [
      'RODE NTG3 指向型麥克風',
      'ZOOM F3 錄音機',
      'LARK MAX Duo 無線領夾麥克風',
      'DJI RS 3 Combo 穩定器與 Manfrotto 專業腳架',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: '廖語芊',
    role: '攝影｜燈光',
    image: '/images/about-3.jpg',
    bio: '負責多機位攝影與現場光線調度，捕捉活動與演出的自然瞬間。',
  },
];
