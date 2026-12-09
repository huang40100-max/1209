# AI 協作紀錄｜星際效應電影介紹網站

## 專案目標

製作《星際效應 Interstellar》電影介紹網站，使用 Netflix 黑紅色系視覺，包含劇情、預告片、電影資訊、演員介紹與 Gallery，並加入 Magic UI 風格動畫及響應式版面。

## AI 提示詞紀錄

### Prompt 1：需求分析
「請扮演熟悉 React、TypeScript 與 Tailwind CSS 的前端工程師。我要製作一個介紹電影《星際效應 Interstellar》的繁體中文網站，視覺採 Netflix 黑紅色系。請規劃 Header、Hero、Synopsis、Trailer、Movie Info、Cast、Gallery、Footer，並說明各區塊資訊與互動方式。不確定的電影資料請標記待查證。」

### Prompt 2：建立前端專案
「請使用 Vite、React、TypeScript 與 Tailwind CSS 建立電影介紹網站。使用可重複使用的元件，語意化 HTML，加入手機版 RWD，並確保導覽列錨點與按鈕可以操作。」

### Prompt 3：Magic UI 動畫
「請以 Magic UI 常見互動概念加入 Text Animate、Shimmer Button、Blur Fade、Bento Grid 與 Marquee。動畫要協助建立視覺層次，不可妨礙閱讀，並尊重 prefers-reduced-motion。」

### Prompt 4：互動功能
「請加入預告片 modal、Gallery 圖片 lightbox、手機版導覽選單展開與收合。按鈕要有可理解的標籤，圖片要有 alt 文字。」

### Prompt 5：圖片生成
「生成一組適合星際科幻電影介紹網站使用的原創太空概念圖，黑色與紅色電影級調色，包含宇航員、黑洞、太空站、異星地景與星空。不要生成電影標題文字或仿冒官方海報。」

### Prompt 6：資料與品質檢查
「請檢視網站是否有錯誤的 import、未使用變數、圖片路徑錯誤、行動版版面溢位或互動問題。電影資訊須以片商與電影資料庫資料交叉查核，不能把 AI 生成的資料直接當成事實。」

## AI 協作反思

### 1. AI 協助最多的部分，以及我修改的內容

AI 協助較多的部分是初始資訊架構、React 元件拆分、CSS 版面、動畫互動與 AI 圖片概念。初稿完成後，我將版面調整成黑底、紅色強調色與電影海報式主視覺，調整標題大小、間距與區塊順序；也把預告片設為點擊後才開啟的彈出視窗，避免載入頁面就自動播放。

我也修改了圖片使用方式：主視覺與 Gallery 主圖改用 AI 生成的原創科幻概念圖，並在網站標註不是官方劇照；演員照片仍是示意素材，避免讓使用者誤以為是演員本人。手機版另調整導覽選單、卡片欄數與圖片比例。

### 2. 遇到的錯誤與如何判斷程式碼及資料正確

- **圖片格式與載入路徑：** 原始 AI 圖片檔案較大，不適合直接當作網站資產。本專案將主視覺與藝廊圖轉成較小的 WebP，再以 Base64 文字資產載入；若生成圖載入失敗，網站仍保留太空背景圖作為 fallback。
- **Magic UI 使用方式：** Magic UI 元件常以複製元件原始碼方式使用。本專案以 Framer Motion 自訂實作相近的 Text Animate、Shimmer Button、Blur Fade、Bento Grid 與 Marquee 效果，並清楚註明不是直接安裝的 Magic UI 官方元件套件。
- **第三方影片：** YouTube 嵌入可能受地區或影片設定影響，因此需要實際按下預告片按鈕測試；無法播放時，需改連片商官方預告片。
- **版面與互動：** 需要用桌機與手機寬度測試，確認導覽列、Gallery、圖片放大視窗與影片 modal 不會溢出，並檢查關閉按鈕是否有效。
- **電影資料：** 將電影年份、上映日期、片長、類型、導演及演員角色與片商官方頁面及 AFI Catalog 等資料比對。上映日期會因市場不同而異，因此網站標示採用的美國上映日期，不混用不同市場日期。

判斷程式碼正確性時，先閱讀套件文件，再執行 `npm install`、`npm run build)，檢查 TypeScript 與 Vite 錯誤，最後在瀏覽器測試連結、按鈕、影片、圖片與 RWD。判斷資料正確性時，優先使用片商與電影資料庫來源，交叉比對重要欄位。AI 產生的內容只作為初稿，不能直接視為正確。

## 參考資料

- Paramount Pictures – Interstellar：https://www.paramountpictures.com/movies/interstellar
- AFI Catalog – Interstellar：https://catalog.afi.com/Film/70145-INTERSTELLAR
- Magic UI 官方文件：https://magicui.design/docs
- Tailwind CSS 文件：https://tailwindcss.com/docs

## 交件前檢查

- [ ] `npm run build` 成功
- [ ] 手機與桌機版都正常顯示
- [ ] Trailer modal 可以開啟及關閉
- [ ] Gallery 圖片可以放大檢視及關閉
- [ ] 圖片載入失敗時有 fallback
- [ ] 圖片來源與非官方聲明清楚
- [ ] 至少三種動畫效果運作正常
