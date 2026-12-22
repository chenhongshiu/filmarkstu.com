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
  serviceAreas: ['臺中', '嘉義', '全臺'],
  ogImage: '/images/concert-2.jpg',
  description:
    '山峰傳媒工作室（FILMARK STUDIO）專注於影片企劃製作、大學與研究計畫成果影片、企業形象宣傳、音樂會攝影錄影錄音及平面活動攝影。常駐臺中與嘉義，承接全臺委託。',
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
    title: '國立嘉義大學 UI GreenMetric 永續形象片',
    category: '形象與研究',
    badge: 'University Film',
    year: '2026',
    summary: '呈現國立嘉義大學永續校園與國際評比亮點，結合航拍地景、人物訪談與沉穩敘事剪輯。',
    featured: true,
  },
  {
    id: '9pj2l4OzmXE',
    title: '水湳藝術公園｜公園裡的美麗情懷',
    category: '獲獎與微電影',
    badge: 'First Prize 首獎',
    year: '2024',
    summary: '2024 臺中市「水湳藝術拍拍走」微影片比賽首獎作品，以詩意光影凝視城市與地景藝術。',
    featured: true,
  },
  {
    id: 'y_rbaTEu7Fc',
    title: '更長的路｜36 小時影像不停拍',
    category: '獲獎與微電影',
    badge: 'Official Selection',
    year: '2024',
    summary: '第四屆有事青年節「36 小時影像不停拍」入圍短片，於極限時程中完成完整場面調度與敘事。',
    featured: true,
  },
  {
    id: 'id9q_QvKGOo',
    title: '嘉義巡禮｜綠色能源',
    category: '形象與研究',
    badge: 'Research Documentary',
    year: '2025',
    summary: '紀錄嘉義在地綠能發展與環境永續議題，將學術研究脈絡轉譯為清晰可感的紀實影像。',
    featured: true,
  },
  {
    id: 'd8BKqMPvMpA',
    title: '嘉義巡禮｜民雄歷史文化與產業',
    category: '形象與研究',
    badge: 'Cultural Archive',
    year: '2025',
    summary: '走訪嘉義民雄歷史街區與地方產業，透過職人訪談與實景鏡頭留存土地記憶。',
  },
  {
    id: 'kZ4_FSWjYEo',
    title: '嘉義巡禮｜森林五感體驗',
    category: '活動紀錄',
    badge: 'Field Documentary',
    year: '2025',
    summary: '紀錄山林五感體驗現場，保留細膩自然環境音景與參與者的真實神情。',
  },
  {
    id: 'UHULh17n0fw',
    title: 'She Walks in Beauty',
    category: '藝文創作',
    badge: 'Art & Music',
    year: '2025',
    summary: '結合古典音樂呼吸感與低調光影層次的藝文影像創作。',
  },
  {
    id: '3esWl3u7zGI',
    title: '第五屆大和獎微電影徵選《回家》',
    category: '獲獎與微電影',
    badge: 'Narrative Short',
    year: '2025',
    summary: '原創劇情短片，由分鏡構作、現場燈光造型至後期聲音設計全程獨立製作。',
  },
  {
    id: 'jRM3Cs1rW0E',
    title: '追尋回聲 Chasing Echoes',
    category: '獲獎與微電影',
    badge: 'Narrative Short',
    year: '2024',
    summary: '以聲音與記憶為敘事軸心的劇情短片，探索聽覺層次與畫面留白的對話。',
  },
  {
    id: 'UvGWrSoF4kA',
    title: '微電影｜胖丁的逆襲',
    category: '獲獎與微電影',
    badge: 'Narrative Short',
    year: '2025',
    summary: '生動輕快的敘事節奏與角色表演捕捉，呈現多元類型片的執導彈性。',
  },
  {
    id: 'oEqyv6oiFyA',
    title: '嘉義市家庭教育中心｜新婚教育工作坊',
    category: '活動紀錄',
    badge: 'Public Sector',
    year: '2024',
    summary: '公部門工作坊紀實與精華剪輯，精準收錄講者觀點與現場互動溫度。',
  },
  {
    id: 's4RFzfWPnkA',
    title: '嘉義市家庭教育中心｜多元社區女力圈',
    category: '活動紀錄',
    badge: 'Public Sector',
    year: '2024',
    summary: '社區性別意識與成長紀錄，以沉穩自然的鏡頭語言傳遞公共教育價值。',
  },
  {
    id: 'Cai_fz5KW74',
    title: '台北市和平扶輪社｜嘉義腦麻協會活動紀實',
    category: '活動紀錄',
    badge: 'Non-Profit',
    year: '2024',
    summary: '公益團體關懷活動紀錄，克制而真摯地呈現現場陪伴與社會影響力。',
  },
  {
    id: '1g1Xs9ateAA',
    title: '黑膠唱片｜Cinematic Study',
    category: '藝文創作',
    badge: 'Visual Study',
    year: '2024',
    summary: '器物特寫、暗部光影控制與底片質感調色研究。',
  },
  {
    id: 'Q0GKn32f5d4',
    title: 'Action｜動態運鏡研究',
    category: '藝文創作',
    badge: 'Motion Study',
    year: '2025',
    summary: '高動態運鏡與節奏剪輯實驗，展現商業短片的視覺張力。',
  },
];

export const SELECTED_INSTITUTIONS = [
  '國立嘉義大學',
  '嘉義市政府文化局',
  '嘉義市政府衛生局',
  '戴德森醫療財團法人嘉義基督教醫院',
  '衛生福利部嘉義醫院',
  '柳營奇美醫院',
  'AKIRA-SEIKI 捷力精機',
  '智邦公益館',
  '國際扶輪社（台北市和平扶輪社）',
  '嘉義市家庭教育中心',
  '嘉義市攝影學會',
  'TBIC 2026 研討會',
];

export const PROCESS_STEPS = [
  { step: '01', en: 'Consultation', title: '需求訪談與報價', desc: '釐清拍攝目的、播映場域與預算規模，提出具體的企劃構想與透明報價單。' },
  { step: '02', en: 'Pre-Production', title: '企劃腳本與簽約', desc: '擬定訪綱、分鏡方向、拍攝時程與交付規格，簽署正式合約以保障雙方權益。' },
  { step: '03', en: 'Principal Photography', title: '現場拍攝與收音', desc: '全片幅雙機位、棚燈控光與 32-bit 專業收音進場，並配置提詞器與甲方同步無線監看。' },
  { step: '04', en: 'Rough Cut', title: '初剪與結構審核', desc: '完成敘事剪輯、基礎調光與聲音整理，提供線上審片連結供團隊檢視回饋。' },
  { step: '05', en: 'Finishing', title: '精剪調色與混音', desc: '依據回饋精修節奏、字幕校對、電影感色彩定調與母帶級音量平衡。' },
  { step: '06', en: 'Delivery', title: '母帶交付與結案', desc: '交付 4K 高畫質成片、社群比例版本或雲端與實體檔案備份，支援公部門與學校核銷流程。' },
];

export const EQUIPMENT_CATEGORIES = [
  {
    code: '01 / CAMERA',
    category: '全片幅電影級機身',
    benefit: '4K 10-bit 4:2:2 色彩深度與極致低光純淨度，在昏暗音樂廳與舞台環境依然保留豐富暗部細節。',
    items: ['SONY A7S III — 4K 120p 低光主力機身', 'SONY A7 IV — 雙機位敘事與高解析平面機身'],
  },
  {
    code: '02 / OPTICS',
    category: 'SONY G Master / G 原廠鏡頭群',
    benefit: '兼顧人物專訪的立體柔和散景，以及大型演藝廳後排不干擾觀眾的長焦特寫能力。',
    items: [
      'SONY FE 50mm F1.4 GM — 大光圈人物專訪與空間氛圍',
      'SONY FE 70-200mm F4 G OSS II — 音樂廳與研討會中長焦特寫',
      'SONY FE 24-105mm F4 G — 紀實跟拍全能焦段',
    ],
  },
  {
    code: '03 / LOCATION SOUND',
    category: '32-bit Float 現場收音系統',
    benefit: '無懼古典樂強奏突波與現場動態落差，徹底消除削波破音，忠實捕捉空間殘響與清晰人聲。',
    items: [
      'ZOOM F3 — 32-bit Float 專業現場錄音機',
      'RODE NTG3 — 廣播級超指向型電容麥克風',
      'HOLLYLAND LARK MAX Duo — 雙人無線領夾收音系統',
    ],
  },
  {
    code: '04 / LIGHTING & GRIP',
    category: '影視級雙色溫燈光與控光',
    benefit: '為教授訪談、企業高層肖像與室內場景雕塑自然立體的面部光影。',
    items: [
      'Aputure Amaran 200x S × 2 — 高顯色雙色溫主燈',
      'Aputure Amaran 60x S — 輪廓光與眼神光配置',
      'Aputure Light Dome 90 / Light Dome Mini III 柔光系統',
      'C-STAND 專業旗板燈架組',
    ],
  },
  {
    code: '05 / AERIAL & MOTION',
    category: '航拍與精密動態運鏡',
    benefit: '從山林地景、大學校園鳥瞰到器物微距滑軌，建立富有呼吸感的鏡頭運動。',
    items: [
      'DJI Mavic 3 — 哈蘇 4/3 吋感光元件 5.1K 空拍機',
      'DJI RS 3 Combo — 三軸電子穩定器',
      'iFootage Shark Slider Nano — 精密程控電動滑軌',
      'Manfrotto 專業液壓雲台腳架系統',
    ],
  },
  {
    code: '06 / DIRECTOR VILLAGE',
    category: '現場提詞與同步監看',
    benefit: '受訪者直視鏡頭從容表達、不需背稿；委託方現場即時確認畫面構圖，溝通零落差。',
    items: [
      'Desview T12S — 鏡頭前專業分光提詞器',
      'HOLLYLAND Mars M1 Enhanced — 甲方同步無線圖傳監看螢幕',
    ],
  },
];

export const TEAM_MEMBERS = [
  {
    name: '陳泓旭',
    enName: 'Chen Hong-Shiu',
    role: '創辦人｜導演・攝影・剪輯',
    image: '/images/about-2.jpg',
    isStudioWhiteBg: true,
    bio: '畢業於國立嘉義大學音樂學系，現就讀世新大學廣播電視電影學系碩士班。兼具古典音樂讀譜聽覺素養與電影場面調度訓練，曾獲 2024 臺中市水湳藝術微影片比賽首獎。',
  },
  {
    name: '邱俊澄',
    enName: 'Chiu Chun-Cheng',
    role: '現場收音｜燈光工程',
    image: '/images/about-1.jpg',
    isStudioWhiteBg: false,
    bio: '負責現場多軌收音工程與影視佈光設計，確保專訪人聲純淨、音樂動態飽滿以及畫面光影層次自然。',
  },
  {
    name: '廖語芊',
    enName: 'Liao Yu-Chien',
    role: '攝影｜燈光協力',
    image: '/images/about-3.jpg',
    isStudioWhiteBg: false,
    bio: '負責多機位攝影視角與現場光線調度，以敏銳觀察力捕捉藝文演出與紀實現場的細微情感。',
  },
];
