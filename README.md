# Template: Phone Study UI（行動學習 UI 設計範本）

參考 [`game-japanese-katsuyou-basic`](../game-japanese-katsuyou-basic) 提煉而成的 **手機優先（Mobile-First）靜態學習應用 UI 範本與設計規範庫**，作為未來所有語言／知識學習型 Web App 專案的標準起點。

<p align="center">
  <img src="docs/logo/logo.svg" alt="Phone Study UI Template Logo" width="128" />
</p>

## 核心特色

- **手機優先單欄骨架**：`<= 550px` 自動滿版全出血（Full-Bleed），`> 550px` 維持置中 `480px` 圓角卡片欄（`--radius: 28px`）並顯示緩動漸層背景與微粒質感。
- **零閃爍深色主題**：以 `src/styles/app.css` 作為唯一配色權威，結合 `@media (prefers-color-scheme: dark)` 與 `[data-theme='dark']`，首次繪製即跟隨系統主題；自動化測試嚴禁任何元件或 JS 出現字面色碼。
- **原生手感與分頁視窗**：內建 `usePagingWindow` 滑動視窗（閱讀器 5 槽／翻卡 9 槽）、1:1 跟手橫向拖曳、Web Animations API 190ms 減速落定、3D 翻卡（`rotateY` 240ms）、iOS 防橡皮筋捲動守衛與行動端雙指縮放守衛。
- **嚴謹三層架構**：`src/engine/`（無框架命令註冊表 + 純資料 Session）× `src/commands/`（統一 `{ ok, result | error }` 回傳契約）× `src/views/` + `src/components/`（薄 Vue 3 視圖）。
- **開箱即用的 9 個標準畫面**：包含啟動載入、首頁、單元選擇器、閱讀器、可搜尋目錄、翻卡練習、拼寫／鍵盤測驗、設定頁與 **即時 UI 元件規範展示頁（Showcase）**。
- **零後端、零字型下載、零 CDN**：使用系統 CJK 字體棧與 build-time 內聯 Lucide SVG 圖示，直接輸出靜態目錄 `output/` 部署至 GitHub Pages。

## 快速啟動

需求：Node.js `^20.19.0` 或 `>= 22.12.0`。

```bash
npm install
npm run dev      # 啟動本地開發伺服器
npm test         # 執行 Vitest 單元與規範測試
npm run build    # 輸出靜態部署檔案至 output/
```

## 設計規範與文件索引

| 文件 | 說明 |
|---|---|
| [`AGENTS.md`](AGENTS.md) | 開發者與 AI 協作契約：三層架構、命令規則、零字面色碼與驗收清單 |
| [`docs/design-system.md`](docs/design-system.md) | 視覺與排版規範：手機／桌面斷點、字級階梯、元件高度標準、熱區與無障礙 |
| [`docs/theme.md`](docs/theme.md) | 色彩與主題規範：完整語意權杖表、淺色／深色數值、換膚指南與自動化檢查 |
| [`docs/components.md`](docs/components.md) | 元件與畫面規範：所有通用元件 API、版面結構與標準狀態機 |
| [`docs/motion-and-gestures.md`](docs/motion-and-gestures.md) | 動效與手勢規範：分頁視窗、1:1 拖曳、3D 翻卡、自繪捲軸、iOS/Android 守衛與減動效 |
| [`docs/architecture.md`](docs/architecture.md) | 工程架構規範：命令契約、`session` 狀態模型、純函式與配接器邊界、建置產物 |
| [`docs/new-project-guide.md`](docs/new-project-guide.md) | 新專案啟用指南：從複製範本、品牌換膚、接上真實資料到部署 GitHub Pages 的完整步驟 |

## 目錄結構

```text
template-phone-study-ui/
├── .github/workflows/static.yml   # GitHub Pages 自動建置部署流程
├── docs/                          # 設計規範與 logo 資源
│   ├── logo/logo.svg
│   ├── design-system.md
│   ├── theme.md
│   ├── components.md
│   ├── motion-and-gestures.md
│   ├── architecture.md
│   └── new-project-guide.md
├── src/
│   ├── config/app.js              # 單一品牌與儲存庫設定來源
│   ├── styles/app.css             # 唯一設計權杖與全域佈局樣式表
│   ├── engine/                    # 命令註冊表、錯誤封裝、Session 工廠
│   ├── commands/                  # 10 個區域命令模組（boot, nav, theme, picker, settings, study, reader, card, quiz, link）
│   ├── study/                     # 純資料處理、篩選、評分、計分與範例資料集
│   ├── storage/                   # localStorage 配接器（含安全降級）
│   ├── ui/                        # 純幾何／動效／主題規則與薄 DOM 配接器
│   ├── components/                # 13 個可複用 UI 元件
│   ├── views/                     # 9 個標準薄視圖畫面
│   ├── App.vue                    # 雙欄殼層、轉場動畫與頁邊捲軸
│   └── main.js                    # 啟動組裝、主題綁定與全域手勢守衛
├── index.html                     # 固定縮放手機 viewport 與 favicon 宣告
├── vite.config.js                 # BASE 路徑、output/ 輸出與 Vitest 設定
├── AGENTS.md
└── README.md
```

---

Build with ❤ by Mane
