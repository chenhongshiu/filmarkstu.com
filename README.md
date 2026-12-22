# 山峰傳媒工作室 FILMARK STUDIO 官網

官方網站原始碼（[https://www.filmarkstu.com](https://www.filmarkstu.com)），採用 **Astro 5 + Tailwind CSS v4** 建置，純靜態輸出，專為極致載入速度、SEO 自然流量成長與高轉換設計，託管於 **Cloudflare Pages**（免費方案）。

## 本機開發與建置

```bash
npm install
npm run dev      # 本機預覽 http://localhost:4321
npm run build    # 建置靜態網站到 dist/
npm run preview  # 預覽建置結果
```

## 專案結構

- `src/data/site.ts` — 品牌聯絡資訊、YouTube 影片作品清單、合作品牌、器材清單、團隊成員、合作流程
- `src/content/blog/*.md` — SEO 部落格文章（新增 `.md` 檔即自動上架並納入 `sitemap-index.xml`）
- `src/pages/` — 各頁面（`/`、`/video`、`/concert`、`/photography`、`/equipment`、`/about`、`/blog`、`/contact`）
- `public/images/` — 網站圖片與平面攝影作品集（已最佳化壓縮）
- `public/_redirects` — Cloudflare Pages 301 永久轉址規則（承接舊版 Wix 網址權重）
- `public/robots.txt` — 搜尋引擎爬蟲與 Sitemap 宣告

## Cloudflare Pages 部署設定

1. 登入 Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. 選擇 GitHub 倉庫 `chenhongshiu/filmarkstu.com`
3. 建置設定：
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. 部署完成後，在 **Custom domains** 綁定 `www.filmarkstu.com` 與 `filmarkstu.com` 即可自動啟用免費 HTTPS。
