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
  ogImage: '/images/concert-2.jpg',
  description:
    '山峰傳媒工作室提供影片企劃製作、大學與研究計畫成果影片、企業形象宣傳、音樂會攝影錄影錄音及平面活動攝影。服務臺中、嘉義與全臺各地。',
};

export interface VideoProject {
  id: string;
  title: string;
  category: '形象與研究' | '活動紀錄' | '獲獎與微電影' | '藝文創作';
  badge?: string;
  year: string;
  featured?: boolean;
}

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'jHmpVzPk-Gg',
    title: '國立嘉義大學 UI GreenMetric 永續形象片',
    category: '形象與研究',
    year: '2026',
    featured: true,
  },
  {
    id: '9pj2l4OzmXE',
    title: '水湳藝術公園｜公園裡的美麗情懷',
    category: '獲獎與微電影',
    badge: '首獎作品',
    year: '2024',
    featured: true,
  },
  {
    id: 'y_rbaTEu7Fc',
    title: '更長的路｜36 小時影像不停拍',
    category: '獲獎與微電影',
    badge: '競賽入圍',
    year: '2024',
    featured: true,
  },
  {
    id: 'id9q_QvKGOo',
    title: '嘉義巡禮｜綠色能源',
    category: '形象與研究',
    year: '2025',
    featured: true,
  },
  {
    id: 'd8BKqMPvMpA',
    title: '嘉義巡禮｜民雄歷史文化與產業',
    category: '形象與研究',
    year: '2025',
  },
  {
    id: 'kZ4_FSWjYEo',
    title: '嘉義巡禮｜森林五感體驗',
    category: '活動紀錄',
    year: '2025',
  },
  {
    id: 'UHULh17n0fw',
    title: '藝文影像｜漫步於美之中',
    category: '藝文創作',
    year: '2025',
  },
  {
    id: '3esWl3u7zGI',
    title: '第五屆大和獎微電影徵選《回家》',
    category: '獲獎與微電影',
    year: '2025',
  },
  {
    id: 'jRM3Cs1rW0E',
    title: '微電影《追尋回聲》',
    category: '獲獎與微電影',
    year: '2024',
  },
  {
    id: 'UvGWrSoF4kA',
    title: '微電影《胖丁的逆襲》',
    category: '獲獎與微電影',
    year: '2025',
  },
  {
    id: 'oEqyv6oiFyA',
    title: '嘉義市家庭教育中心｜新婚教育工作坊',
    category: '活動紀錄',
    year: '2024',
  },
  {
    id: 's4RFzfWPnkA',
    title: '嘉義市家庭教育中心｜多元社區女力圈',
    category: '活動紀錄',
    year: '2024',
  },
  {
    id: 'Cai_fz5KW74',
    title: '台北市和平扶輪社｜嘉義腦麻協會活動紀錄',
    category: '活動紀錄',
    year: '2024',
  },
  {
    id: '1g1Xs9ateAA',
    title: '黑膠唱片｜光影質感短片',
    category: '藝文創作',
    year: '2024',
  },
  {
    id: 'Q0GKn32f5d4',
    title: '動態運鏡視覺短片',
    category: '藝文創作',
    year: '2025',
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
  'TBIC 研討會',
];

export const PROCESS_STEPS = [
  { step: '01', title: '需求討論與報價', desc: '了解拍攝目的與預算，提供清楚報價。' },
  { step: '02', title: '簽約與拍攝規劃', desc: '確認腳本方向、時程與交付規格。' },
  { step: '03', title: '現場專業拍攝', desc: '多機攝錄、專業收音與現場同步監看。' },
  { step: '04', title: '初剪線上審片', desc: '提供初版影片，方便團隊檢視討論。' },
  { step: '05', title: '細部修改調色', desc: '依回饋調整節奏、字幕、色彩與聲音。' },
  { step: '06', title: '高畫質成品交付', desc: '交付 4K 成片，配合學校與企業核銷。' },
];

export const EQUIPMENT_CATEGORIES = [
  {
    category: '專業錄影機',
    items: ['SONY A7S III', 'SONY A7 IV'],
  },
  {
    category: '原廠鏡頭群',
    items: [
      'SONY FE 50mm F1.4 GM',
      'SONY FE 70-200mm F4 G OSS II',
      'SONY FE 24-105mm F4 G',
    ],
  },
  {
    category: '專業收音設備',
    items: [
      'ZOOM F3（32-bit 不爆音專業錄音機）',
      'RODE NTG3 指向型麥克風',
      'LARK MAX Duo 無線領夾麥克風',
    ],
  },
  {
    category: '影視燈光系統',
    items: [
      'Aputure Amaran 200x S（兩盞）',
      'Aputure Amaran 60x S',
      'Aputure Light Dome 90 / Mini III 柔光罩',
      'C-STAND 專業燈架',
    ],
  },
  {
    category: '空拍與穩定運鏡',
    items: [
      'DJI Mavic 3 專業空拍機',
      'DJI RS 3 Combo 穩定器',
      'IFOOTAGE Shark Slider Nano 電動滑軌',
      'Manfrotto 專業腳架',
    ],
  },
  {
    category: '提詞與現場監看',
    items: [
      'Desview T12S 提詞器（讓受訪者講話自然不卡頓）',
      'HOLLYLAND Mars M1 無線監看螢幕（客戶現場同步看畫面）',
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
    name: '邱俊澄',
    role: '收音｜燈光',
    image: '/images/about-1.jpg',
    isStudioWhiteBg: false,
    bio: '負責現場收音與影視燈光架設，確保人聲清晰、音樂飽滿。',
  },
  {
    name: '廖語芊',
    role: '攝影｜燈光',
    image: '/images/about-3.jpg',
    isStudioWhiteBg: false,
    bio: '負責多機位攝影與現場光線調度，捕捉活動與演出的自然瞬間。',
  },
];
