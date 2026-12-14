# LABUBU 第一頁 — VS Code 版本

只有首頁；包含你提供的 Labubu 模型、自動轉動、輕微浮動、拖曳旋轉、縮放、暫停及重設視角。

## 方法一：VS Code Live Server

1. 解壓縮整個 ZIP。
2. VS Code → File → Open Folder → 選擇 `Labubu_P1` 資料夾。
3. 如果已有 Live Server，右擊 `index.html` → Open with Live Server。
4. 尚未有 Live Server 的話，可在 VS Code Extensions 搜尋並安裝 Ritwick Dey 的 Live Server，或者使用下面的本機伺服器方法。

**請用伺服器開啟，不要直接雙擊 HTML。** 3D 模型需要透過 HTTP 載入。

## 方法二：Node.js 本機伺服器

如果電腦已有 Node.js，在 VS Code Terminal 輸入：

```sh
npm start
```

然後打開 http://localhost:8080 。停止時按 Ctrl+C。

這個版本已包含程式庫，不需要 `npm install`。

## 主要檔案

- `index.html`：首頁文字與結構。
- `style.css`：背景、字體、版面、手機顯示。
- `app.js`：可閱讀及修改的 3D 控制程式。
- `vendor.js`：本地打包的 Three.js 0.187.0、GLTFLoader、OrbitControls。
- `assets/labubu.gltf`、`assets/labubu-*.bin`：完整模型與材質，請一起保留。
- `assets/labubu-poster.png`：載入前與無法顯示 WebGL 時的靜態預覽。
- `server.mjs`：不需額外套件的本機預覽伺服器。

## 操作

- 滑鼠拖曳：旋轉 Labubu。
- Ctrl + 滾輪：拉近或拉遠。普通滾輪保留網頁捲動。
- 「暫停轉動」：停止自動旋轉與浮動；仍可拖曳。
- 「重設視角」：返回原本視角。
- 鍵盤操作：先 Tab 到模型，左右方向鍵旋轉，上下方向鍵縮放。
- 手機：可橫向拖動模型，垂直滑動保留網頁捲動。

## 常見情況

- 模型約 31 MB，第一次載入需要一點時間；請保留整個 assets 資料夾。
- 如果只看到預覽圖，請確認瀏覽器支援 WebGL 並已啟用硬件加速。
- 字體預設從 Google Fonts 載入；離線時會使用電腦上的備用字體。模型與 3D 程式庫不依賴外部 CDN。
- 如果 8080 已被使用，先關閉之前的預覽伺服器，或修改 server.mjs 最後的連接埠。

## 驗證範圍

已檢查 JavaScript 語法、模型資產引用及本機 HTTP 載入。此工作環境的瀏覽器停用了 WebGL，未能在此實際驗證 3D 拖曳與自動旋轉；請在自己的瀏覽器確認。

## 素材

模型由使用者提供，源自 Meshy。Three.js 使用 MIT License，見 THREE-LICENSE.txt。

## 新增：由右向左彈幕

- 選用使用者提供的第 1、2、3、4、8、9、10、12、13、14、15、18 則原文，共 12 則。
- 留言維持原文，集中外形、配色及喜愛感受；沒有加入價格、明星或產地說法。
- 四行由右向左循環，不接收滑鼠事件，保留拖曳模型操作及底部控制按鈕。
- 右上方「隱藏彈幕」可以關閉，與模型的暫停按鈕各自獨立。
- 頁尾有可展開的留言文字版。系統開啟減少動態效果時會顯示靜態留言。
- 改留言：編輯 `comments.json` 的 text。改速度：編輯 `danmaku.js` 的 duration 秒數（數字越大越慢）。改外觀：編輯 style.css 最後的彈幕樣式。
- 本機伺服器與 Live Server 會載入 comments.json，請一起保留此檔。
