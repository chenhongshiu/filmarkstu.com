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
  serviceAreas: ['臺中', '嘉義', '全臺北中南'],
  ogImage: '/images/og-cover.jpg',
  description:
    '山峰傳媒工作室（FILMARK STUDIO）專注於影片企劃製作、大學與研究計畫成果影片、企業形象宣傳、音樂會攝影錄影錄音及平面活動攝影。服務臺中、嘉義與全臺專案。',
};

export interface VideoProject {
  id: string;
  title: string;
  category: '形象與研究' | '活動紀錄' | '獲獎與微電影' | '藝文創作';
  badge?: string;
  year: string;
  summary: string;
  featured?: boolean;
}

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    id: 'jHmpVzPk-Gg',
    title: '2026 嘉義大學 UI GreenMetric 永續形象片',
    category: '形象與研究',
    badge: '大學形象',
    year: '2026',
    summary: '呈現國立嘉義大學永續校園與國際評比亮點，結合空拍、訪談與精準節奏剪輯。',
    featured: true,
  },
  {
    id: '9pj2l4OzmXE',
    title: '水湳藝術公園｜公園裡的美麗情懷',
    category: '獲獎與微電影',
    badge: '2024 首獎',
    year: '2024',
    summary: '榮獲 2024 臺中市「水湳藝術拍拍走」微影片比賽首獎，以細膩鏡頭捕捉城市與藝術光影。',
    featured: true,
  },
  {
    id: 'y_rbaTEu7Fc',
    title: '更長的路｜36 小時影像不停拍',
    category: '獲獎與微電影',
    badge: '競賽入圍',
    year: '2024',
    summary: '第四屆有事青年節「36 小時影像不停拍」入圍短片，展現極限時程下的敘事與調度能力。',
    featured: true,
  },
  {
    id: 'id9q_QvKGOo',
    title: '嘉義巡禮｜綠色能源',
    category: '形象與研究',
    badge: '地方研究',
    year: '2025',
    summary: '深入紀錄嘉義在地綠能發展與環境永續議題，兼顧專業資訊與視覺流暢度。',
    featured: true,
  },
  {
    id: 'd8BKqMPvMpA',
    title: '嘉義巡禮｜民雄歷史文化與產業',
    category: '形象與研究',
    badge: '文化紀錄',
    year: '2025',
    summary: '走訪嘉義民雄歷史脈絡與地方產業，透過人物訪談與紀實鏡頭說好土地故事。',
    featured: true,
  },
  {
    id: 'kZ4_FSWjYEo',
    title: '嘉義巡禮｜森林五感體驗',
    category: '活動紀錄',
    badge: '教育體驗',
    year: '2025',
    summary: '紀錄自然森林五感體驗活動，完整保留環境音景與參與者的真實互動。',
    featured: true,
  },
  {
    id: 'UHULh17n0fw',
    title: 'She Walks in Beauty',
    category: '藝文創作',
    badge: '藝文影像',
    year: '2025',
    summary: '結合音樂美感與光影氛圍的藝文影像作品，展現細膩的畫面調色與節奏掌控。',
  },
  {
    id: '3esWl3u7zGI',
    title: '第五屆大和獎微電影徵選《回家》',
    category: '獲獎與微電影',
    badge: '微電影',
    year: '2025',
    summary: '溫暖細膩的劇情微電影創作，從分鏡設計、燈光佈局到聲音後製一手包辦。',
  },
  {
    id: 'jRM3Cs1rW0E',
    title: '追尋回聲／Chasing Echoes',
    category: '獲獎與微電影',
    badge: '微電影',
    year: '2024',
    summary: '以聲音與記憶為軸心的原創劇情短片，展現電影級畫面質感與聽覺層次。',
  },
  {
    id: 'UvGWrSoF4kA',
    title: '微電影｜胖丁的逆襲',
    category: '獲獎與微電影',
    badge: '微電影',
    year: '2025',
    summary: '輕鬆生動的敘事節奏與角色表演捕捉，呈現多元風格的劇情製作實力。',
  },
  {
    id: 'oEqyv6oiFyA',
    title: '嘉義市家庭教育中心｜新婚教育工作坊',
    category: '活動紀錄',
    badge: '公部門紀錄',
    year: '2024',
    summary: '公部門工作坊全程活動紀錄與精華剪輯，精準收錄講師重點與學員回饋。',
  },
  {
    id: 's4RFzfWPnkA',
    title: '嘉義市家庭教育中心｜多元社區女力圈',
    category: '活動紀錄',
    badge: '公部門紀錄',
    year: '2024',
    summary: '社區性別意識與成長活動紀錄片，以自然溫暖的運鏡傳達公共教育價值。',
  },
  {
    id: 'Cai_fz5KW74',
    title: '台北市和平扶輪社｜嘉義腦麻協會活動紀錄',
    category: '活動紀錄',
    badge: '公益紀錄',
    year: '2024',
    summary: '公益團體關懷活動紀實，真摯紀錄現場互動與公益影響力。',
  },
  {
    id: '1g1Xs9ateAA',
    title: '黑膠唱片｜Cinematic',
    category: '藝文創作',
    badge: '視覺風格',
    year: '2024',
    summary: '商業質感短片練習，展現產品特寫、燈光層次與電影感調色風格。',
  },
  {
    id: 'Q0GKn32f5d4',
    title: 'Action｜動態影像創作',
    category: '藝文創作',
    badge: '動態運鏡',
    year: '2025',
    summary: '快節奏動態運鏡與轉場剪輯，展現商業短片與品牌宣傳的視覺張力。',
  },
];

export const ADDITIONAL_CLIENTS = [
  'TBIC 2026 活動紀錄',
  '衛生福利部嘉義醫院',
  '柳營奇美醫院',
  '國立嘉義大學',
  '嘉義市家庭教育中心',
  '台北市和平扶輪社',
  '食農教育巡禮',
  '36 技走為上策・工藝手路之旅',
  '咖啡後製困境及解決方法',
  '二陸陸杉',
  '好美里地方紀錄',
  '慈濟大專青年營',
  '里美步道紀錄',
  '木都嘉義',
];

export const PROCESS_STEPS = [
  { step: '01', title: '需求訪談與報價', desc: '瞭解您的拍攝目的、受眾與預算，提供透明報價與企劃建議。' },
  { step: '02', title: '確認細節與簽約', desc: '確認腳本方向、拍攝時程與交付規格，簽訂正式合約並排定拍攝計畫。' },
  { step: '03', title: '專業現場拍攝', desc: '依規劃進場架設電影機、燈光與 32-bit 專業收音，並提供現場無線監看。' },
  { step: '04', title: '初剪審核', desc: '完成剪輯、基本調色與聲音處理後提供初版影片，讓您線上檢視回饋。' },
  { step: '05', title: '精緻修訂調優', desc: '根據您的修改意見精細調整節奏、字幕、色彩與混音細節。' },
  { step: '06', title: '高畫質交付結案', desc: '依需求交付 4K 成片、社群裁切版或雲端／實體備份，完成合作。' },
];

export const EQUIPMENT_CATEGORIES = [
  {
    category: '專業全片幅錄影機',
    benefit: '高感光度與 10-bit 色彩深度，在低光源音樂廳與活動現場依然純淨細膩。',
    items: ['SONY A7S III（4K 120p 低光電影級主機）', 'SONY A7 IV（高解析平面與雙機位備援）'],
  },
  {
    category: 'SONY 原廠 G Master / G 鏡頭群',
    benefit: '兼顧大光圈電影散景與音樂會遠距離特寫，畫面銳利自然。',
    items: [
      'SONY FE 50mm F1.4 GM（人物訪談與氛圍特寫）',
      'SONY FE 70-200mm F4 G OSS II（音樂會與研討會中長焦利器）',
      'SONY FE 24-105mm F4 G（活動紀實全能焦段）',
    ],
  },
  {
    category: '32-bit 專業收音系統',
    benefit: '避免演奏爆音或訪談失真，保留音樂廳原聲動態與清晰人聲。',
    items: [
      'ZOOM F3（32-bit float 不爆音專業錄音機）',
      'RODE NTG3（廣播級指向型收音麥克風）',
      'HOLLYLAND LARK MAX Duo（雙人無線領夾麥克風）',
    ],
  },
  {
    category: '電影級棚燈與控光',
    benefit: '針對人物訪談、形象影片與室內活動打造立體柔和的光影層次。',
    items: [
      'Aputure Amaran 200X S（兩盞，雙色溫高顯色）',
      'Aputure Amaran 60x S',
      'Aputure Light Dome Mini III / Light Dome 90 柔光罩',
      '專業 C-STAND 燈架系統',
    ],
  },
  {
    category: '動態運鏡與空拍系統',
    benefit: '為校園、企業廠房與地方紀錄增添大器航拍與流暢滑順運鏡。',
    items: [
      'DJI Mavic 3（哈蘇鏡頭 5.1K 專業空拍機）',
      'DJI RS 3 COMBO（三軸電子穩定器）',
      'IFOOTAGE Shark Slider Nano（精密電動滑軌）',
      'Manfrotto 專業液壓雲台腳架',
    ],
  },
  {
    category: '客戶體驗加值設備',
    benefit: '讓受訪者講話不卡詞，客戶現場即可即時監看畫面、大幅降低重拍成本。',
    items: [
      'Desview T12S 專業提詞器（讓受訪者與長官講話自然不卡頓）',
      'HOLLYLAND Mars M1 Enhanced（甲方同步無線監看螢幕）',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: '陳泓旭',
    role: '創辦人｜導演｜攝影｜剪輯',
    bio: '畢業於國立嘉義大學音樂學系，並就讀世新大學廣播電視電影學系碩士班。結合古典音樂專業素養與電影敘事訓練，擅長音樂會攝錄音、教育研究計畫影片與品牌形象製作。',
  },
  {
    name: '邱俊澄',
    role: '收音｜燈光',
    bio: '負責現場多軌收音工程與影視佈光，確保訪談清晰、音樂動態飽滿與畫面層次立體。',
  },
  {
    name: '廖語芊',
    role: '攝影｜燈光',
    bio: '負責多機位攝影與現場光線調度，細膩捕捉活動與藝文演出的動人瞬間。',
  },
];
