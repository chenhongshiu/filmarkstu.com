# AGENTS.md — AI 協作維護指南

本專案為 **山峰傳媒工作室（FILMARK STUDIO）** 官方網站（`https://www.filmarkstu.com`），歡迎任何 AI 代理（Antigravity、Claude Code、Cursor、Codex、Gemini CLI 等）直接讀取、修改並推送至 `main` 分支，Cloudflare Pages 會自動部署上線。

## 技術棧
- **Framework**: Astro 5（純靜態輸出，`trailingSlash: 'never'`）
- **Styling**: Tailwind CSS v4（設計變數與按鈕系統定義於 `src/styles/global.css`）
- **Sitemap**: `@astrojs/sitemap`（建置時自動產生 `dist/sitemap-index.xml`）
- **Hosting**: Cloudflare Pages（`public/_redirects` 控制舊版 Wix 網址 301 轉址；單檔上限 25MB）

## 常見維護任務
1. **更換首頁自動播放 Showreel 影片**：將壓縮後 `< 20MB` 且具 `faststart`（`moov` atom 置頂）的 MP4 放入 `public/videos/`（桌面版 `showreel-1080p.mp4`、行動版 `showreel-720p.mp4`）與封面圖 `public/images/showreel-poster.jpg`，並於 `src/data/site.ts` 的 `SHOWREEL` 更新設定。
2. **新增影片作品**：編輯 `src/data/site.ts` 中的 `VIDEO_PROJECTS` 陣列，填入 YouTube 11 碼影片 ID、標題、分類（`大學與研究計畫`｜`醫療與公部門紀錄`｜`企業與地方文化`｜`獲獎與劇情創作`）、年份與 `uploadDate`。
3. **新增 SEO 部落格文章**：在 `src/content/blog/` 新增 `.md` 檔案，frontmatter 需包含 `title`、`description`、`pubDate`、`category`、`readTime`、`tags`，並在內文適度加入連往 `/video`、`/concert`、`/equipment`、`/contact` 的站內連結。
4. **更新聯絡方式／器材／團隊**：直接編輯 `src/data/site.ts`。
5. **新增平面攝影作品**：將壓縮後的圖片（建議寬度 <= 1600px、檔案 < 300KB）放入 `public/images/gallery/` 並更新 `src/pages/photography.astro`。

## 品牌視覺、按鈕工藝與 SEO 規範（極重要）
- **純粹繁體中文（台灣用語）**：主要客戶皆為台灣客戶，**嚴禁放置裝飾性英文小標與中英夾雜標籤**（僅保留器材型號如 `SONY A7S III`、`LINE`、`YouTube` 等必要專有名詞）。
- **字少而精、大字好讀、快速分流**：全站一般文字字級維持 `16px–18px`（`text-base` / `text-lg`）以上；首頁維持「第一屏 Showreel 自動播放 ＋ 第二屏三大客群快速分流入口」結構。
- **統一按鈕與互動系統**：一律使用 `src/styles/global.css` 定義的 `.btn-primary`、`.btn-outline`、`.btn-nav`、`.link-arrow`、`.filter-tab`，維持俐落直角、精準字距與箭頭微動態。
- **嚴禁 AI SaaS 樣板元素**：禁止圓角膠囊標籤（`rounded-full`）、禁止大圓角卡片（`rounded-2xl`）、禁止漸層文字、禁止螢光綠按鈕（`#06C755`）、禁止發光背景球與 Emoji 圖示。
- **結構化資料與 SEO**：每個頁面必須透過 `BaseLayout.astro` 傳入獨特的 `title`、`description` 與 `canonicalPath`（會自動產生 `ProfessionalService` 與 `BreadcrumbList` JSON-LD；影片與文章頁各自輸出 `VideoObject`、`FAQPage`、`Article`）。
- 修改完成後務必執行 `npm run build` 確認零錯誤再 commit & push。
