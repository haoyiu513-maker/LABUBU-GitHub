# V7.9 — Floating Phone
基於 V7.8，只修改第三章搶購大作戰入口及手機彈窗。
- 移除拍立得，改為章節內右側浮動手機與邀請文案，使用原遊戲角色圖及靜態首頁縮略示意。
- 原生 dialog，寬度最多 402px，高度最多 790px 且受 viewport 限制；iframe 內啟用 phone embed mode，固定手機外框及狀態列、內容獨立捲動、付款按鈕 sticky。
- 保留原有遊戲路由、重試、排隊與結局。關閉不重載 iframe，排隊暫停，重開繼續。Escape、關閉按鈕、背景點擊、還原焦點及頁面捲動鎖。
- 不改 Molly vs Labubu 或估價遊戲。獨立頁面非 embed 時維持原樣。
- 測試：JavaScript 語法、ZIP 完整性；Chromium 以獨立 HTML 測試 1440×900 的手機 dialog 尺寸（402×790）與遊戲線上付款重試至成功。由於 localhost 被環境政策封鎖，未完成整站 iframe 串接、手機端及線下排隊實測。
