# LABUBU V7.2 — Character Reversal & Emotional Orbit

從用戶提供的 LABUBU_V7_1.zip 建立獨立副本。

- 移除微博 Labubu/Molly 正中負面比例比較及 +1.10 個百分點；保留五個討論主題比較。
- 以中央雙角色舞台取代年度熱度柱狀圖；2023 年 Molly 較高，2025 年 Labubu 成為巨人。真實平均指數及倍率、數據表、原圖仍可查看。角色高度為戲劇化相對比較，不是等比例數據編碼；中間尺寸不是2024年觀測值。Molly 沒有完整照片，暫用獨立 SVG 全身插畫（非產品照片），可替換 story-assets/reversal-molly.svg；Labubu 使用原有透明模型預覽圖。
- 李佳錡的故事改為同一中央 GLTF 模型、三次 scroll-driven 文字環繞。最後一句為訪問轉述，紅色「那麼紅」放大後銜接下一章。保留原始訪問文字、純閱讀模式及靜態模型備用圖。提供的收藏合照存放為 story-assets/collector-reference.png（非受訪者收藏，不用於該3D場景）。
- 移除獨立 THE TAKEAWAY 頁，研究限制保留於微博互動分析後。
- 其他章節的 HTML 未改動；3D 首頁、原遊戲、既有圖表、原始素材及影片保留。

## 預覽
解壓，VS Code Live Server 打開 index.html，或 npm start 後開啟 http://localhost:8080。

## 檢查
Node 語法、ZIP、HTML 結構、素材路徑、GLTF 依賴及保留章節的 markup 均做靜態檢查。Chromium 能啟動，但本環境載入本機網站時報 ERR_BLOCKED_BY_ADMINISTRATOR，因此尚未完成真實視覺／WebGL／滾動／手機驗收。請在本機以真實瀏覽器測試。沒有宣稱完整視覺驗收成功。
