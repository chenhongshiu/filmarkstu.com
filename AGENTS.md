# AGENTS.md — AI 協作維護指南

本專案為 **山峰傳媒工作室（FILMARK STUDIO）** 官方網站（`https://www.filmarkstu.com`），歡迎任何 AI 代理（Antigravity、Claude Code、Cursor、Codex、Gemini CLI 等）直接讀取、修改並推送至 `main` 分支，Cloudflare Pages 會自動部署上線。

## 技術棧
- **Framework**: Astro 5（純靜態輸出，`trailingSlash: 'never'`）
- **Styling**: Tailwind CSS v4（設計變數定義於 `src/styles/global.css`）
- **Sitemap**: `@astrojs/sitemap`（建置時自動產生 `dist/sitemap-index.xml`）
- **Hosting**: Cloudflare Pages（`public/_redirects` 控制 301 轉址）

## 常見維護任務
1. **新增影片作品**：編輯 `src/data/site.ts` 中的 `VIDEO_PROJECTS` 陣列，填入 YouTube 11 碼影片 ID、標題、分類與年份。
2. **新增 SEO 部落格文章**：在 `src/content/blog/` 新增 `.md` 檔案，frontmatter 需包含 `title`、`description`、`pubDate`、`category`、`readTime`、`tags`。
3. **更新聯絡方式／器材／團隊**：直接編輯 `src/data/site.ts`。
4. **新增平面攝影作品**：將壓縮後的圖片（建議寬度 <= 1600px、檔案 < 300KB）放入 `public/images/gallery/` 並更新 `src/pages/photography.astro`。

## 品牌視覺、語言與反 AI 樣板規範（極重要）
- **純粹繁體中文（台灣用語）**：主要客戶皆為台灣客戶，**嚴禁放置裝飾性英文小標與中英夾雜標籤**（僅保留器材型號如 `SONY A7S III`、`LINE`、`YouTube` 等必要專有名詞）。
- **字少而精、大字好讀**：不要寫冗長小字或細碎圖說；全站一般文字字級維持 `16px–18px`（`text-base` / `text-lg`）以上，讓畫面與劇照成為主角。
- **電影製作公司質感**：
  - 背景黑曜石色 `#09090a`、文字暖象牙白 `#edeae4`、輔助石灰色 `#a39e95`、極克制的古銅金細線 `#bfa06a`。
  - **嚴禁使用 AI SaaS 樣板元素**：禁止圓角膠囊標籤（`rounded-full`）、禁止大圓角卡片（`rounded-2xl`）、禁止漸層文字、禁止螢光綠按鈕（`#06C755`）、禁止發光背景球與 Emoji 圖示。一律採用俐落直角畫框與 `1px` 細線分割。
- 每個頁面都必須透過 `BaseLayout.astro` 傳入獨特的 `title`、`description` 與 `canonicalPath`。
- 修改完成後務必執行 `npm run build` 確認零錯誤再 commit & push。
