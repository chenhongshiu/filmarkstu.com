# AGENTS.md — AI 協作維護指南

本專案為 **山峰傳媒工作室（FILMARK STUDIO）** 官方網站（`https://www.filmarkstu.com`），歡迎任何 AI 代理（Antigravity、Claude Code、Cursor、Codex、Gemini CLI 等）直接讀取、修改並推送至 `main` 分支，Cloudflare Pages 會自動部署上線。

## 技術棧
- **Framework**: Astro 5（純靜態輸出，`trailingSlash: 'never'`）
- **Styling**: Tailwind CSS v4（Apple 精品淺色系設計變數與按鈕系統定義於 `src/styles/global.css`）
- **Sitemap**: `@astrojs/sitemap`（建置時自動產生 `dist/sitemap-index.xml`）
- **Hosting**: Cloudflare Pages（`public/_redirects` 控制舊版 Wix 網址 301 轉址；單檔上限 25MB）

## 常見維護任務
1. **更換首頁自動播放 Showreel 影片**：將壓縮後 `< 20MB` 且具 `faststart`（`moov` atom 置頂）的 MP4 放入 `public/videos/`（桌面版 `showreel-1080p.mp4`、行動版 `showreel-720p.mp4`）與高質感封面圖 `public/images/showreel-poster.jpg`，並於 `src/data/site.ts` 的 `SHOWREEL` 更新設定。首頁 Showreel 採無聲循環播放、維持原片 100% 明亮清透無暗色遮罩、不加多餘音軌或重播控制鍵。
2. **新增影片作品**：編輯 `src/data/site.ts` 中的 `VIDEO_PROJECTS` 陣列，填入 YouTube 11 碼影片 ID、獨立標題、分類（`大學與研究計畫`｜`公部門與公益紀錄`｜`劇情短片創作`）、年份、`uploadDate` 與 `thumbQuality`（優先使用 `maxresdefault`）。僅將視覺最精緻的代表作標記 `featured: true`（呈現於首頁與影片頁頂部）；其餘歷年專案自動歸類於 `/video` 最下方專區。未獲獎的作品勿標示獲獎。
3. **更新聯絡方式／統一編號／器材／團隊**：直接編輯 `src/data/site.ts`（`taxId` 填入統一編號後會自動顯示於頁尾與 JSON-LD）。
4. **新增平面攝影作品**：將壓縮後的圖片（建議寬度 <= 1600px、檔案 < 300KB）放入 `public/images/gallery/` 並更新 `src/pages/photography.astro`。

## 品牌視覺、文案與 SEO 規範（極重要）
- **Apple 精品淺色系質感**：全站採潔白畫布 `#FFFFFF`、冷灰石材 `#F5F5F7` 交錯節奏，搭配深炭墨 `#1D1D1F` 與克制灰階 `#515154` / `#6E6E73`、極細建築分隔線與現代無襯線字體（`SF Pro TC / PingFang TC / Noto Sans TC`），讓全彩攝影與 Showreel 成為視覺焦點。商標透過 `mix-blend-multiply` 自然融合於淺色底色。
- **純粹繁體中文（台灣用語）**：主要客戶皆為台灣客戶，**嚴禁放置裝飾性英文小標與中英夾雜標籤**（僅保留器材型號如 `SONY FX5`、`SONY A7S III`、`Netflix`、`RAW`、`LINE`、`YouTube` 等必要專有名詞）。
- **真人自然語氣、拒絕 AI 否定話術**：正面陳述提供的服務與優勢，**禁止使用「免去外包轉租費用」、「不需背稿」等 AI 常見否定句式**；創辦人介紹保持專業導演身分，學歷寫正式全名（`世新大學 廣播電視電影學系研究所`、`國立嘉義大學 音樂學系`），不寫「就讀中」等學生感文字；按鈕與篩選不寫精確作品數量；照片維持彩色呈現。
- **常駐與服務地區**：常駐臺北與臺中，服務臺北、臺中、嘉義及全臺各地。
- **統一按鈕與互動系統**：一律使用 `src/styles/global.css` 定義的 `.btn-primary`、`.btn-outline`、`.btn-nav`、`.link-arrow`、`.filter-tab`，維持俐落直角、精準字距與箭頭微動態。
- **嚴禁 AI SaaS 樣板元素**：禁止深黑配燙金樣板、禁止圓角膠囊標籤（`rounded-full`）、禁止大圓角卡片（`rounded-2xl`）、禁止漸層文字、禁止螢光綠按鈕（`#06C755`）、禁止發光背景球與 Emoji 圖示。
- **結構化資料與 SEO**：每個頁面必須透過 `BaseLayout.astro` 傳入獨特的 `title`、`description` 與 `canonicalPath`（會自動產生 `ProfessionalService` 與 `BreadcrumbList` JSON-LD；影片與服務頁各自輸出 `VideoObject`、`FAQPage`）。
- 修改完成後務必執行 `npm run build` 確認零錯誤再 commit & push。
