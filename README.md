# HAIYI 官網（haiyi-tech.com）

海奕智研科技團隊的官方網站：金融教育與虛擬資金模擬學習。不提供投資建議。

- 正式網址：https://haiyi-tech.com/
- 這個 repo 只放已建置好的靜態檔，由 Cloudflare Worker `haiyi-site` 轉送到 haiyi-tech.com。
- 介面 v6（2026-12-30）：ChatGPT 重新設計，Claude 整合。首頁、/academy/、/login/ 共用 site.css 和 site.js；3D 地球來自 globe.js。
- /learn/ 和 /tour/ 是沿用的獨立頁面；/start/ 會轉到 /learn/index.html。
- 管理員後台還沒上線，要等 Google 登入和資料庫接好。

© 2026 海奕智研科技團隊

## 內容從哪裡來（2026-12-30 起）
- 「最新消息」「市場消息」(/news/) 與「情境故事題」(/story/) 由資料庫提供（Supabase haiyi-fx 的 public.site_feed）：只顯示已審文章與已發布題目。
- 控制台 /admin/：管理員用 Google 帳號登入後，可以審稿（批次通過／退回／撤下／編輯文字）、新增與發布情境故事題、查看操作紀錄。權限在資料庫檢查。
- 改內容不用改這個 repo；改版面或新功能才要改這裡。

## v7 首頁（2027-01-02）
- 首頁改為 index.html 單一檔案（開場片布幕、主標題、3D 地球與經緯轉盤、便利貼桌面），素材在 /home/。英文版沿用原本的首頁，在 /en/。
- 新手練習和教學筆記連到 https://miler-du.github.io/haiyi-fx-beginner/ （最新版）。FX 完整版暫時不放連結。
- 背景音樂：/home/music.mp3。2027-01-02 Ethen 決定先使用；Google 若公布限制，把 index.html 的 MUSIC 改成 false，並移除 /m/index.html 的聲音鍵。
- 一步退回：revert 這個 commit。

## 手機專用首頁（2027-01-02）
- /m/index.html。伺服器（Worker haiyi-site）依瀏覽器判斷，手機開 / 會拿到這一頁，網址不變。
- 直式開場片 /m/film-v1.mp4；素材改版時換檔名（媒體快取一天）。
- 規則：離開畫面就停止更新；不用模糊濾鏡與混合模式。
