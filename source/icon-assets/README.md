# 世界茶葉歷史年表｜透明外框修正版

## 去背方式
- 使用原始日／夜插畫分別裁切。
- 以圓角矩形 Alpha 遮罩去除外框以外的背景。
- 圖示內部的米白色或深藍色底圖完整保留。
- PNG 圓角外部為真正透明像素（Alpha=0），不是白色填色。
- 各尺寸重新套用抗鋸齒遮罩，避免縮放後產生白色邊角。

## 檔案
- `icons/`：1024×1024 日／夜原始 PNG
- `web/`：16、32、48、64 PNG、日／夜 ICO、日／夜 SVG、Manifest、HTML head 範例
- `ios/`：180×180 Apple Touch Icon（日間預設、夜間備用）
- `pwa/`：192×192、512×512 日／夜 PNG

## 部署
1. 將目錄放入網站公開目錄，並確認 `web/head-snippet.html` 中路徑符合實際部署位置。
2. 將 `web/head-snippet.html` 內容加入 HTML `<head>`。
3. iPhone 加入主畫面使用 `ios/apple-touch-icon.png`。iOS Apple Touch Icon 使用固定圖示，預設提供白天版。
4. 網站 Favicon 透過 `prefers-color-scheme` 在支援的瀏覽器切換日／夜版。

## 驗證
每個 PNG 四角 Alpha=0、中心 Alpha=255。
