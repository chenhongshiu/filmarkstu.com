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
  ogImage: '/images/showreel-poster.jpg',
  description:
    '山峰傳媒工作室（臺中・嘉義・全臺）提供影片企劃製作、大學與研究計畫成果影片、企業形象影片拍攝、音樂會攝影錄影錄音（NT$5,000起）及商業活動平面攝影。',
};

export const SHOWREEL = {
  videoDesktop: '/videos/showreel-1080p.mp4',
  videoMobile: '/videos/showreel-720p.mp4',
  poster: '/images/showreel-poster.jpg',
  title: '山峰傳媒工作室｜年度短片與影像作品集錦 Showreel',
  description: '涵蓋獲獎微電影、大學研究計畫形象、音樂廳鋼琴獨奏錄影與空拍紀實之年度作品集錦。',
  uploadDate: '2026-07-08',
  durationIso: 'PT17S',
};

export type VideoCategory =
  | '大學與研究計畫'
  | '醫療與公部門紀錄'
  | '企業與地方文化'
  | '獲獎與劇情創作';

export interface VideoProject {
  id: string;
  title: string;
  category: VideoCategory;
  badge?: string;
  year: string;
  uploadDate: string;
  featured?: boolean;
}

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'jHmpVzPk-Gg',
    title: '國立嘉義大學 UI GreenMetric 國際永續校園形象片',
    category: '大學與研究計畫',
    badge: '大學形象',
    year: '2026',
    uploadDate: '2026-07-08',
    featured: true,
  },
  {
    id: '9pj2l4OzmXE',
    title: '水湳藝術公園｜公園裡的美麗情懷',
    category: '獲獎與劇情創作',
    badge: '首獎作品',
    year: '2024',
    uploadDate: '2024-02-26',
    featured: true,
  },
  {
    id: '5F_rt7kPKI8',
    title: 'TBIC 2026 研討會活動紀錄',
    category: '大學與研究計畫',
    badge: '學術研討會',
    year: '2026',
    uploadDate: '2026-03-15',
    featured: true,
  },
  {
    id: 'doHBfsAMTL8',
    title: '衛生福利部嘉義醫院｜醫療活動紀錄',
    category: '醫療與公部門紀錄',
    badge: '醫療院所',
    year: '2025',
    uploadDate: '2025-05-10',
    featured: true,
  },
  {
    id: 'y_rbaTEu7Fc',
    title: '更長的路｜36 小時影像不停拍',
    category: '獲獎與劇情創作',
    badge: '競賽入圍',
    year: '2024',
    uploadDate: '2025-02-19',
    featured: true,
  },
  {
    id: 'id9q_QvKGOo',
    title: '嘉義巡禮｜綠色能源研究紀錄',
    category: '大學與研究計畫',
    badge: '研究計畫',
    year: '2025',
    uploadDate: '2025-02-13',
    featured: true,
  },
  {
    id: '16SYfNEYMFo',
    title: '柳營奇美醫院｜院內活動紀實',
    category: '醫療與公部門紀錄',
    badge: '醫療院所',
    year: '2025',
    uploadDate: '2025-04-20',
  },
  {
    id: 'H0fXh41fGoE',
    title: '36 技走為上策｜工藝手路之旅',
    category: '企業與地方文化',
    badge: '文化工藝',
    year: '2025',
    uploadDate: '2025-03-18',
  },
  {
    id: 'y7-AKBxnkeY',
    title: '咖啡後製困境及解決方法｜產學研究紀錄',
    category: '大學與研究計畫',
    badge: '產學研究',
    year: '2025',
    uploadDate: '2025-03-05',
  },
  {
    id: 'd8BKqMPvMpA',
    title: '嘉義巡禮｜民雄歷史文化與產業',
    category: '企業與地方文化',
    year: '2025',
    uploadDate: '2025-02-13',
  },
  {
    id: 'kZ4_FSWjYEo',
    title: '嘉義巡禮｜森林五感體驗',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-13',
  },
  {
    id: 'iLowcQ-yloc',
    title: '食農教育巡禮｜教育活動紀錄',
    category: '大學與研究計畫',
    year: '2025',
    uploadDate: '2025-02-10',
  },
  {
    id: 'lNmcpGh19XI',
    title: '木都嘉義｜城市文化影像紀錄',
    category: '企業與地方文化',
    year: '2025',
    uploadDate: '2025-02-01',
  },
  {
    id: '0KxIn2CHf_A',
    title: '好美里｜海岸地方生態與文化紀錄',
    category: '企業與地方文化',
    year: '2025',
    uploadDate: '2025-01-28',
  },
  {
    id: 'drqkRJItBLM',
    title: '里美步道｜自然山林步道紀錄',
    category: '企業與地方文化',
    year: '2025',
    uploadDate: '2025-01-26',
  },
  {
    id: 'iq87F95knHo',
    title: '2025 人生創客大專青年營｜營隊全程紀錄',
    category: '醫療與公部門紀錄',
    badge: '大型營隊',
    year: '2025',
    uploadDate: '2025-02-05',
  },
  {
    id: 'oEqyv6oiFyA',
    title: '嘉義市家庭教育中心｜新婚教育工作坊',
    category: '醫療與公部門紀錄',
    badge: '公部門',
    year: '2024',
    uploadDate: '2024-02-21',
  },
  {
    id: 's4RFzfWPnkA',
    title: '嘉義市家庭教育中心｜多元社區女力圈',
    category: '醫療與公部門紀錄',
    badge: '公部門',
    year: '2024',
    uploadDate: '2024-02-21',
  },
  {
    id: 'Cai_fz5KW74',
    title: '台北市和平扶輪社｜嘉義腦麻協會公益紀錄',
    category: '醫療與公部門紀錄',
    badge: '公益團體',
    year: '2024',
    uploadDate: '2024-02-21',
  },
  {
    id: '3esWl3u7zGI',
    title: '第五屆大和獎微電影徵選《回家》',
    category: '獲獎與劇情創作',
    badge: '微電影',
    year: '2025',
    uploadDate: '2025-01-25',
  },
  {
    id: 'jRM3Cs1rW0E',
    title: '劇情微電影《追尋回聲》',
    category: '獲獎與劇情創作',
    badge: '微電影',
    year: '2024',
    uploadDate: '2024-06-13',
  },
  {
    id: 'UvGWrSoF4kA',
    title: '劇情微電影《胖丁的逆襲》',
    category: '獲獎與劇情創作',
    year: '2025',
    uploadDate: '2025-02-18',
  },
  {
    id: 'UHULh17n0fw',
    title: '藝文短片｜漫步於美之中',
    category: '獲獎與劇情創作',
    year: '2025',
    uploadDate: '2025-07-14',
  },
  {
    id: '1g1Xs9ateAA',
    title: '黑膠唱片｜器物光影短片',
    category: '企業與地方文化',
    year: '2024',
    uploadDate: '2024-02-12',
  },
];

export const SELECTED_INSTITUTIONS = [
  '國立嘉義大學',
  '嘉義市政府文化局',
  '嘉義市政府衛生局',
  '嘉義基督教醫院',
  '衛生福利部嘉義醫院',
  '柳營奇美醫院',
  'AKIRA-SEIKI 捷力精機',
  '智邦公益館',
  '台北市和平扶輪社',
  '嘉義市家庭教育中心',
  '嘉義市攝影學會',
  'TBIC 2026 研討會',
];

export const PROCESS_STEPS = [
  { step: '01', title: '需求討論與報價', desc: '告知用途、日期與預算，24 小時內提供清楚報價。' },
  { step: '02', title: '簽約與企劃準備', desc: '確認訪綱或拍攝動線，簽訂正式合約。' },
  { step: '03', title: '現場專業拍攝', desc: '雙機 4K、專業收音、提詞器與現場同步監看。' },
  { step: '04', title: '初剪線上審片', desc: '提供雲端審片連結，方便團隊確認內容。' },
  { step: '05', title: '細部修改調色', desc: '依回饋精修字幕、節奏、色彩與音量平衡。' },
  { step: '06', title: '成品交付與核銷', desc: '交付 4K 高畫質成片，配合學校、機關與企業報帳核銷。' },
];

export const EQUIPMENT_CATEGORIES = [
  {
    category: '專業全片幅錄影機',
    items: ['SONY A7S III（4K 低光電影級主機）', 'SONY A7 IV（雙機位與高畫質平面機身）'],
  },
  {
    category: 'SONY 原廠鏡頭群',
    items: [
      'SONY FE 50mm F1.4 GM（人物專訪大光圈定焦）',
      'SONY FE 70-200mm F4 G OSS II（音樂廳與大型會場長焦）',
      'SONY FE 24-105mm F4 G（活動紀實標準變焦）',
    ],
  },
  {
    category: '32-bit 專業收音設備',
    items: [
      'ZOOM F3（32-bit 不爆音專業錄音機）',
      'RODE NTG3（廣播級指向型麥克風）',
      'LARK MAX Duo（雙人無線領夾麥克風）',
    ],
  },
  {
    category: '影視燈光系統',
    items: [
      'Aputure Amaran 200x S 雙色溫主燈（兩盞）',
      'Aputure Amaran 60x S 輪廓燈',
      'Aputure Light Dome 90 / Mini III 柔光罩與 C-STAND 燈架',
    ],
  },
  {
    category: '空拍與穩定運鏡',
    items: [
      'DJI Mavic 3（哈蘇鏡頭 5.1K 專業空拍機）',
      'DJI RS 3 Combo 三軸穩定器',
      'IFOOTAGE Shark Slider Nano 電動滑軌與 Manfrotto 專業腳架',
    ],
  },
  {
    category: '提詞與客戶現場監看',
    items: [
      'Desview T12S 專業提詞器（讓受訪師長與主管講話自然不卡頓）',
      'HOLLYLAND Mars M1 無線監看螢幕（客戶現場同步確認畫面）',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: '陳泓旭',
    role: '創辦人｜導演・攝影・剪輯',
    image: '/images/about-2.jpg',
    isStudioWhiteBg: true,
    bio: '國立嘉義大學音樂學系畢業、世新大學廣播電視電影學系碩士班。曾獲 2024 臺中市水湳藝術拍拍走微影片比賽首獎。',
  },
  {
    name: '廖語芊',
    role: '攝影｜燈光',
    image: '/images/about-3.jpg',
    isStudioWhiteBg: false,
    bio: '負責多機位攝影與現場光線調度，捕捉活動與演出的自然瞬間。',
  },
];
