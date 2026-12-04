# 視覺與排版設計規範（Design System）

本文件定義 `template-phone-study-ui` 的佈局幾何、響應式斷點、字體系統、元件尺寸階梯與無障礙標準。實作權威位於 [`src/styles/app.css`](../src/styles/app.css) 與 [`index.html`](../index.html)。

---

## 1. 手機優先版面幾何（Mobile-First Geometry）

整個應用圍繞「單一學習欄（`.column`）」設計，所有畫面皆在此欄內流轉：

| 視窗寬度 | 版面模式 | 欄寬與外距 | 圓角與陰影 | 背景表現 |
|---|---|---|---|---|
| `<= 550px`（手機） | **Full-Bleed 全出血** | `width: 100%`，`--page-gutter: 16px`，`padding: 20px 16px 0` | `border-radius: 0`，`box-shadow: none` | 直接顯示 `--column` 純色，關閉背景漸層與微粒（`body::after { display: none }`） |
| `> 550px`（平板／桌面） | **Framed Column 置中卡片欄** | `width: min(100%, 480px)`，`--page-gutter: 24px`，`.app-shell` 上下邊距 `max(16px, env(safe-area-inset-top))` / `24px` | `border-radius: var(--radius)`（`28px`），`box-shadow: var(--shadow)` | 緩動雙輻射漸層 `--page-background`（30s `background-drift`）疊加微粒噪點 |

### 動態視窗高度（Dynamic Viewport Height）

- 殼層與短畫面（`LoadingView`、`HomeView`、`PickerView`、`CardView`、`QuizView`、`SettingsView`、`TocView`、`ShowcaseView`）使用 `100dvh` 搭配 `100vh` 備援，避免 iOS Safari 工具列伸縮產生多餘捲動空間。
- 桌面模式減去 `.app-shell` 的垂直內距：`calc(100dvh - 64px)`；手機模式（`<= 550px`）減去上內距：`calc(100dvh - 20px)`。
- 底部安全區域全面採用 `max(<gap>, env(safe-area-inset-bottom))`：
  - 一般學習與設定畫面底部間距為 **10px**（`Reader`、`Card`、`Quiz`、`Settings`、`Toc`）。
  - `PickerView` 的「開始」主按鈕底部間距為 **20px**（`StickyFooter` 的 `bottom-gap="primary"`），提供足夠的拇指安全點擊緩衝。

---

## 2. 字體系統與字級階梯（Typography）

### 字體棧（禁止下載外部 CJK Webfont）

```css
font-family: 'Hiragino Sans', 'Noto Sans TC', 'Noto Sans JP', sans-serif;
line-height: 1.5;
-webkit-font-smoothing: antialiased;
```

> **重要 CSS 規則**：瀏覽器預設不會讓 `<button>` 繼承 `font-family`，Arial 的 CJK 備援字型會撐高行盒並破壞 `36px` 按鈕高度。因此**所有按鈕元件與 `.button`、`.chip`、`.choice`、`.form-select`、`.toc-row` 都必須顯式宣告 `font: inherit`**。

### 字級與字重階梯

| 層級 | 用途 | 字級 | 字重 | 字距（letter-spacing） | 顏色權杖 |
|---|---|---|---|---|---|
| 品牌主標 | 首頁 `.site-title` | `clamp(1.9rem, 7.4vw, 2.6rem)` | `700` | `0.02em` | `--ink` |
| 核心詞彙 | 閱讀器／翻卡／測驗主詞 | `2rem` – `2.3rem` | `700` | `normal` | `--ink`（錯誤時 `--error`） |
| 面板主標 | 完成面板 `.complete-title` | `1.3rem` | `600` | `0.02em` | `--ink` |
| 品牌副標 | 首頁 `.site-subtitle` | `clamp(1.05rem, 4.2vw, 1.35rem)` | `600` | `0.16em` | `--accent` |
| 頂欄標題 | `TopBar` `.bar-title` | `1rem`（置中）/ `1.1rem`（靠左） | `600` | `0.02em` | `--ink` |
| 內文／釋義 | 釋義 `.gloss`、例句、設定列標題 | `0.95rem` – `1rem` | `400` | `normal` | `--ink` / `--ink-soft` |
| 讀音／註記 | 輔助讀音、翻譯、筆記 | `0.84rem` – `0.92rem` | `400` | `0` – `0.04em` | `--ink-soft` / `--note` |
| 區段標籤 | `單元`、`來源`、`目標`、題型名稱 | `0.78rem` – `0.82rem` | `600` | `0.14em` – `0.18em` | `--muted` / `--ink-soft` |
| 氣泡提示 | `.chip-tip` Tooltip | `0.72rem` | `400` | `normal` | `--tooltip-ink` |

數字與計數（如課號 `第1課`、正確率 `%`、選擇題數字）統一加上 `font-variant-numeric: tabular-nums` 防止版面跳動。

---

## 3. 尺寸、圓角與觸控熱區規範

| 元件類型 | 高度 / 尺寸 | 圓角（Radius） | 備註 |
|---|---|---|---|
| 首頁入口按鈕 / 完成返回鈕 | `60px` | `10px` | 高優先度拇指熱區，全寬堆疊 |
| 底部主要動作（`開始`、上下翻頁） | `50px` | `10px` | 搭配 `StickyFooter` 上緣 28px 漸層遮罩 |
| 設定列（單行） | `52px` | — | 垂直置中容納 `52×32px` Switch |
| 頂欄高度 / 圖示按鈕 | `48px` / `48×48px` | `12px`（圖示鈕） | 圖示尺寸固定 `22px` |
| 測驗虛擬鍵盤按鍵 | `48px` | `10px` | 5 欄網格 `gap: 8px` |
| 目錄列 / 搜尋框 / 輸入框 | `44px` | `10px` – `12px` | 列間距 `8px`，不畫額外分隔線 |
| 標準按鈕 / 單元 Chip / 下拉觸發器 | `36px` | `10px` | 刻意採用 `10px` 微圓角使其讀作「按鈕」而非膠囊 |
| 首頁主題切換圓鈕 | `36×36px` | `50%` | 位於 `SiteHead` 副標題右側 `8px` |
| 分類與課號 Tag 標籤 | 隨字高 + `4px 10px` | `999px` | 膠囊狀唯讀資訊標籤 |
| 翻卡卡片本體 | `min-height: 340px` | `24px` | 配合 `--shadow-card` 與 `--line` 邊框 |
| 雙向自繪捲軸指示條 | 寬 `4px` | `999px` | 桌面細指標具備左右各 `8px`、上下各 `6px` 隱形抓取區 |

---

## 4. 圖示與媒體規範

- **圖示庫**：統一使用 `lucide-vue-next`，由 Vite 在編譯期以 Tree-shaken SVG 內聯打包。常用圖示映射：
  - 返回：`ArrowLeft`（`22px`）
  - 應用入口：`Grip`（`22px`）
  - 目錄：`List`（`22px`）
  - 設定：`Settings`（`22px`）
  - 搜尋 / 清除：`Search`（`22px`） / `X`（`18px`）
  - 下拉箭頭：`ChevronDown`（`16px`，展開旋轉 `180deg`）
  - 翻頁箭頭：`ChevronLeft` / `ChevronRight`（`18px`）
  - 主題切換：`Moon` / `Sun`（`18px`）
- **品牌圖示**：`docs/logo/logo.svg`（1:1 比例），於 `index.html` 透過相對路徑 `./docs/logo/logo.svg` 引用，確保在任何 GitHub Pages 子路徑下都能正確解析。

---

## 5. 無障礙與互動回饋

1. **停用狀態表意明確**：
   - `PickerView` 空單元與衝突目標 Chip 使用 `disabled` + `opacity: 0.45` + 透明底，並由外層 `.chip-wrap` 承接 hover 顯示 `.chip-tip` 說明原因（因為原生 `disabled` 按鈕不接收指標事件與鍵盤焦點）。
   - `PickerView` 尚未滿足條件時的「開始」按鈕**不另外加一行紅字警告**，而是直接讓按鈕本身呈現紅框透明底（`--error`）、無陰影，並把缺少條件寫在按鈕文字上（`請至少選擇一門課程才可以開始` / `請至少選擇一個目標才可以開始`）。
2. **語意角色屬性**：
   - 載入 Spinner 與完成面板宣告 `role="status"`。
   - 開關元件宣告 `role="switch"` 與 `:aria-checked`。
   - 選擇 Chip 與切換按鈕宣告 `:aria-pressed`。
   - 裝飾性分隔線（`.hrule`）、Tooltip 與粒子特效一律標記 `aria-hidden="true"`。
3. **錯誤雙重刪除線**：被標記為 `errorFlag` 的示範詞彙使用 `--error` 紅色加上 `text-decoration-style: double` 雙重刪除線，並保留原字清晰可辨。
