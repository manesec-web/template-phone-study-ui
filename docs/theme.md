# 色彩與主題規範（Theme & Tokens）

本文件為色彩與淺色／深色主題的權威規格。所有顏色值皆集中定義於 [`src/styles/app.css`](../src/styles/app.css)。

---

## 1. 雙重防護的零字面色碼規則

- **規則**：`src/**/*.{vue,js,css}` 中，除了 `src/styles/app.css` 之外，**任何檔案都不允許出現 `#hex`、`rgb()`、`rgba()`、`hsl()`、`hsla()`**。
- **自動化檢查**：[`src/styles/color-literal.test.js`](../src/styles/color-literal.test.js) 會在每次 `npm test` 掃描全部原始碼，發現違規立即失敗。
- **好處**：更換品牌色系時，只需修改 `src/styles/app.css` 頂部的淺色與深色權杖表，全站 9 個畫面與所有元件自動完成換膚，絕不遺漏任何陰影、框線或深色模式對比。

---

## 2. 語意權杖角色表（Token Roles）

| 權杖名稱 | 語意角色 | 使用場景 |
|---|---|---|
| `--ink` / `--ink-soft` / `--muted` | 主文字 / 次要文字 / 安靜提示 | 標題與正文、副標與翻譯、欄位小標題與停用標籤 |
| `--column` / `--surface` / `--surface-strong` / `--bg` | 主欄底色 / 卡片表面 / 浮起表面 / 底色 | `.column` 吸頂列遮罩、卡片／按鈕／輸入框、hover 態與錯題條 |
| `--accent` / `--accent-ink` | 品牌強調色 / 強調底上的文字 | 主要按鈕、選中 Chip、開關開啟態、選中選項文字 |
| `--highlight` | 學習目標高亮 | 例句中命中的學習詞彙（區別於 `--accent`） |
| `--note` | 用法筆記色 | 閱讀器與設定中的筆記文字，獨立成色不加框 |
| `--error` / `--error-strong` | 錯誤／警告 / 刪除高亮 | 錯誤項目雙刪除線、測驗答錯框、無效開始按鈕、目錄搜尋命中字 |
| `--success` | 成功狀態 | 成功指示與狀態展示 |
| `--line` | 分隔線與邊框 | `.hrule`、卡片框線、按鈕框線、標籤外框 |
| `--tint` / `--tint-strong` / `--track` / `--accent-tint` | 互動疊色 | Hover 底色、開關關閉軌道、載入進度底軌、目錄目前項目背景 |
| `--tooltip` / `--tooltip-ink` | 反色氣泡與 Toast | `.chip-tip`、頂部 `ToastBanner`（淺色主題為深底白字，深色主題為提亮底淺字，避免雙白重疊） |
| `--thumb` / `--thumb-edge` | 自繪捲軸指示條 | `PageScrollBar` 與 `ScrollThumb` |
| `--overlay` | 遮罩背景 | `AboutSheet` 半透明遮罩 |
| `--knob` / `--shadow-*` | 滑動圓鈕與層級陰影 | `ToggleSwitch`、`.column`、卡片、浮層與 Toast |
| `--tone-{purple,red,blue,amber,green}*` | 語意膠囊／徽章組 | 分類步驟標籤與 callout（含前景色、淡底色與邊框色） |
| `--page-background` / `--grain-*` | 桌面模式外圍背景 | 雙輻射漸層與微粒紋理 |

---

## 3. 預設主題數值（Warm Ivory × Indigo）

### 淺色主題（`:root`）

```css
color-scheme: light;
--ink: #24213a;
--ink-soft: #5c5872;
--muted: #8b86a0;
--column: #fbf7ef;
--surface: #ffffff;
--surface-strong: #f3efe6;
--bg: #fbf7ef;
--accent: #4a3f9f;
--accent-ink: #ffffff;
--highlight: #7c3aed;
--note: #b45309;
--error: #dc2626;
--error-strong: #8a2f3a;
--success: #15803d;
--link-strong: #1d4ed8;
--line: rgba(36, 33, 58, 0.12);
--tint: rgba(36, 33, 58, 0.06);
--tint-strong: rgba(36, 33, 58, 0.15);
--track: rgba(36, 33, 58, 0.1);
--accent-tint: rgba(74, 63, 159, 0.1);
--tooltip: #24213a;
--tooltip-ink: #ffffff;
--thumb: rgba(36, 33, 58, 0.32);
--thumb-edge: rgba(255, 255, 255, 0.18);
--overlay: rgba(16, 12, 40, 0.45);
--knob: #ffffff;
--radius: 28px;
--shadow: 0 18px 40px rgba(20, 16, 50, 0.22);
--shadow-knob: 0 1px 4px rgba(0, 0, 0, 0.25);
--shadow-accent: 0 10px 24px rgba(74, 63, 159, 0.28);
--shadow-card: 0 12px 30px rgba(20, 16, 50, 0.08);
--shadow-float: 0 16px 34px rgba(20, 16, 50, 0.18);
--shadow-pop: 0 10px 24px rgba(20, 16, 50, 0.25);
--progress-from: #4a3f9f;
--progress-to: #c9853f;
```

### 深色主題（同步寫入 `@media (prefers-color-scheme: dark)` 與 `:root[data-theme='dark']`）

```css
color-scheme: dark;
--ink: #f3eee6;
--ink-soft: #b8b2c4;
--muted: #9a94ab;
--column: #1b1824;
--surface: #262231;
--surface-strong: #302b3d;
--bg: #141119;
--accent: #8a7bf5;
--accent-ink: #ffffff;
--highlight: #bda6ff;
--note: #f0b46b;
--error: #ff7070;
--error-strong: #ff9a9a;
--success: #4ade80;
--link-strong: #8fb6ff;
--line: rgba(243, 238, 230, 0.14);
--tint: rgba(243, 238, 230, 0.07);
--tint-strong: rgba(243, 238, 230, 0.16);
--track: rgba(243, 238, 230, 0.12);
--accent-tint: rgba(138, 123, 245, 0.22);
--tooltip: #332d45;
--tooltip-ink: #f6f2ea;
--thumb: rgba(243, 238, 230, 0.34);
--thumb-edge: rgba(255, 255, 255, 0.14);
--overlay: rgba(4, 3, 10, 0.65);
--knob: #f3eee6;
--shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
--progress-from: #8a7bf5;
--progress-to: #d99a54;
```

---

## 4. 主題切換狀態機與無閃爍實作

1. **首次繪製防閃爍（Zero-FOUC）**：
   CSS 同時在兩個選擇器定義深色權杖：
   - `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) { … } }`：在 JavaScript 執行前的第一幀即依作業系統設定繪製深色，不會出現白屏閃爍。
   - `:root[data-theme='dark'] { … }`：使用者手動點擊切換為深色時立即生效。
2. **優先順序（[`src/ui/theme.js`](../src/ui/theme.js)）**：
   - 若 `localStorage` 存有 `<storagePrefix>-theme`（`'light'` 或 `'dark'`），則 `source: 'user'`，**使用者選擇優先**，不再受系統外觀變更影響。
   - 若無儲存值，則 `source: 'system'`，頁面持續監聽 `matchMedia('(prefers-color-scheme: dark)')` 即時跟隨系統日夜切換；系統自動切換時**不寫入** `localStorage`。
3. **切換鈕位置與語意（[`ThemeToggle.vue`](../src/components/ThemeToggle.vue)）**：
   - 首頁中置於 `SiteHead` 副標題列的三欄網格（`1fr auto 1fr`）右側軌道，緊貼副標題最末字向右 `8px`。
   - 淺色時顯示月亮圖示（`切換為深色模式`），深色時顯示太陽圖示（`切換為淺色模式`），圖示永遠代表「點擊後將切換至的目標主題」。

---

## 5. 如何衍生新品牌色系（例如藍色／綠色系）

若新專案需要改為冷色藍調（可參考姊妹專案 `study-minna-no-nihongo-vocabulary-basic`）：

1. 調整 `--column`（如淺藍白 `#f4f8fc` / 深海藍 `#101a2b`）與 `--surface`（純白 / `#182436`）。
2. 調整 `--accent` 與 `--accent-ink`：**務必檢查深色模式對比度**——若深色模式的 `--accent` 採用高亮度淺藍（如 `#7eb6ff`），`--accent-ink` 必須改為深墨色（如 `#08111f`），不可在淺藍底上放白字。
3. 同步更新 `index.html` 的 `<meta name="theme-color" ...>` 與 `docs/logo/logo.svg`。
4. 執行 `npm test` 確認所有樣式無字面色碼外洩，並打開首頁的「UI 元件規範（Showcase）」畫面實際切換淺／深色檢視全部色票與按鈕狀態。
