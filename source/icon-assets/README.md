# 世界茶葉歷史年表｜圖示資產包

## 資產內容
- `icons/icon-day*.png`：白天版主圖示，米白、朱紅印章、日輪與青綠山巒。
- `icons/icon-night*.png`：夜晚版主圖示，靛藍夜色、月輪與金色雲浪。
- `web/favicon.svg`：簡化「茶史」印章向量圖。
- `web/favicon.ico`：16/32/48/64 px 多尺寸瀏覽器圖示。
- `web/site.webmanifest`：PWA manifest，預設使用白天版圖示。
- `web/head-snippet.html`：可貼入網站 `<head>` 的引用範例。
- `ios/apple-touch-icon.png`：180×180 iPhone 主畫面圖示（固定白天版）。

## 部署方式
1. 將 `icons/`、`web/`、`ios/` 三個資料夾放到網站公開目錄，保持路徑一致；若部署路徑不同，請同步修改 `head-snippet.html` 與 `site.webmanifest`。
2. 將 `head-snippet.html` 內容放進 HTML 的 `<head>`。
3. 部署後直接測試 `/web/favicon.svg`、`/web/favicon.ico`、`/ios/apple-touch-icon.png` 是否可公開讀取。
4. iPhone 使用 Safari 開啟網站 → 分享 → 加入主畫面。若舊圖示仍存在，先刪除主畫面捷徑再重新加入。

## 日夜切換說明
- 網站分頁的日夜版 PNG 使用 `prefers-color-scheme` 的 `<link media>` 選擇；不同瀏覽器對分頁圖示即時更新的支援可能不同。
- iPhone 的 `apple-touch-icon` 在此包中固定使用白天版，因為 iOS 加入主畫面的網站圖示不保證依網站深淺色模式切換。若要 iOS 深色主畫面圖示，需另行採用 iOS 的深色／著色圖示機制或原生 App icon 管線。
- PWA manifest 目前以白天版作為通用安裝圖示；可依產品策略改成夜晚版或增加平台專用圖示。

## 色彩基準
- 紙色：`#F5EEE2`
- 朱紅：`#B83A2D`
- 夜色：`#101F32`
- 青綠：`#718B78`
- 暖金：`#C99A4A`

## 注意
圖示主視覺由生成式影像製作，細節可能帶有插畫筆觸；favicon 則是獨立繪製的簡化印章，避免在 16px 下失去辨識度。正式上線前請在實際網站路徑與 iPhone 裝置驗證快取及顯示效果。
