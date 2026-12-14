# 黑紅也是紅 · Labubu vs MOLLY

## 開啟
先解壓縮整個資料夾，再雙擊 index.html；不需要安裝套件或連網。
不要只把 index.html 移到其他地方，請保留 assets、style.css 和 game.js。

## VS Code
1. File → Open Folder，選擇 labubu-vs-molly。
2. 可直接在瀏覽器開啟 index.html。若已有 Live Server，右鍵 index.html → Open with Live Server。
3. 或在終端執行 `python3 -m http.server 8000`，開啟 http://localhost:8000。

## 操作
點擊畫面或按空白鍵／Enter：開始 → Labubu 對白 → MOLLY 回應 → 收手指 → 下一回合。
逐字顯示期間按一次會顯示完整句子，不會跳過對白。
第四回合收手指後約一秒自動進入結局，也可按按鈕立即查看。
再玩一次重置為四隻手指；音效開關保留目前選擇。
三種原創音效由 Web Audio 即時合成，不需要音檔。首次互動後才能發聲。
系統的減少動態效果設定會停用逐字和主要轉場動畫。

## 嵌入原有網站
將整個資料夾上傳到網站的 mini-game 路徑，使用 iframe 隔離樣式及鍵盤事件：

```html
<iframe
  src="/mini-game/index.html"
  title="黑紅也是紅：Labubu vs MOLLY"
  style="width:100%;height:900px;border:0;display:block"
  allow="autoplay"
></iframe>
```

手機建議至少 740px 高，桌面可用 850–950px。玩家點入遊戲後使用鍵盤。
若網站部署在子目錄，將 src 改成實際相對路徑。無後端、無 API key、無 CDN。

## 修改
game.js 頂部 rounds 陣列包含四回合文字。第二回合使用「等等……你確定這是好事？」；第三回合使用「這也能拿來炫耀？！」。
index.html 的 ending 區塊是三句結尾文字。style.css 可修改紅灰顏色、角色大小及手機排版。

## 素材
assets/title.png：原有標題貼紙，裁去空白。
assets/labubu.png、molly-4.png：以原有 JPG 經內建圖像工具去背，遊戲內將 Labubu 水平翻轉。
assets/molly-3.png 至 molly-0.png：使用上傳的 PNG，保留透明背景與原構圖。
MOLLY 五張畫布統一為 1421 × 1107，使用相同定位及尺寸顯示。原生成圖片本身臉部存在細微差異，因此切換不是像素級完全固定。
去背提示：Remove the black background to actual transparency. Preserve character, hand, face, crop and exact composition. Do not redesign. Keep orientation and aspect ratio.
角色與標題為使用者提供的素材；程式及合成音效為此次製作。
對白依使用者提供內容原樣呈現，未另行查證其新聞或收入排名敘述。

## 驗證
已通過 JavaScript 語法檢查及狀態流程測試：四回合、對白順序、4→3→2→1→0、結局、重玩、計時器取消和鍵盤推進。
已以實際瀏覽器查看手機寬度畫面及第一回合互動。音效未做實際聆聽驗證。
