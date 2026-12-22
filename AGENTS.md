# AGENTS.md — AI 協作維護指南

本專案為 **山峰傳媒工作室（FILMARK STUDIO）** 官方網站（`https://www.filmarkstu.com`），歡迎任何 AI 代理（Antigravity、Claude Code、Cursor、Codex、Gemini CLI 等）直接讀取、修改並推送至 `main` 分支，Cloudflare Pages 會自動部署上線。

## 技術棧
- **Framework**: Astro 5（純靜態輸出，`trailingSlash: 'never'`）
- **Styling**: Tailwind CSS v4（設計變數定義於 `src/styles/global.css`）
- **Sitemap**: `@astrojs/sitemap`（建置時自動產生 `dist/sitemap-index.xml`）
- **Hosting**: Cloudflare Pages（`public/_redirects` 控制 301 轉址）

## 常見維護任務
1. **新增影片作品**：編輯 `src/data/site.ts` 中的 `VIDEO_PROJECTS` 陣列，填入 YouTube 11 碼影片 ID、標題、分類與簡介。
2. **新增 SEO 部落格文章**：在 `src/content/blog/` 新增 `.md` 檔案，frontmatter 需包含 `title`、`description`、`pubDate`、`category`、`readTime`、`tags`。
3. **更新聯絡方式／器材／團隊**：直接編輯 `src/data/site.ts`。
4. **新增平面攝影作品**：將壓縮後的圖片（建議寬度 <= 1600px、檔案 < 300KB）放入 `public/images/gallery/` 並更新 `src/pages/photography.astro`。

## 品牌與 SEO 規範
- 語系：`zh-Hant-TW`（繁體中文，台灣用語）
- 視覺風格：深色電影質感（背景 `#0b0b0d`，強調色香檳金 `#d4a853`，字體 `Noto Serif TC` + `Noto Sans TC`）
- 每個頁面都必須透過 `BaseLayout.astro` 傳入獨特的 `title`、`description` 與 `canonicalPath`
- 修改完成後務必執行 `npm run build` 確認零錯誤再 commit & push
