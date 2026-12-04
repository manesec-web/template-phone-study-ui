# 元件與畫面結構規範（Components & Screen Patterns）

本文件說明 `src/components/` 所有通用元件的介面契約，以及 `src/views/` 9 個標準畫面的視覺與狀態結構。

---

## 1. 可複用 UI 元件目錄（`src/components/`）

| 元件 | 用途 | Props / Slots / Events | 關鍵視覺與互動規則 |
|---|---|---|---|
| `SiteHead.vue` | 三行首頁標頭 | Props: `title`, `subtitle`, `lede`；Slot: `#aside` | 副標題列使用 `1fr auto 1fr` 網格，確保副標絕對置中而 `#aside` 緊貼末字右側 `8px` |
| `ThemeToggle.vue` | 淺／深色圓形切換鈕 | —（直接讀寫 `store`） | `36×36px` 圓形，外框 `--line`，切換 `theme.toggle`，帶 `aria-pressed` 與 `title` |
| `TopBar.vue` | 頂部吸頂導覽列 | Props: `title`, `showBack`, `align` (`center` \| `left`)；Slot: `#right`；Emit: `back` | 固定 `48px` 高、`.bar--sticky` 實心 `--column` 底色；右側未插槽時自動補 `48px` Spacer 保持標題置中 |
| `StickyFooter.vue` | 底部吸底操作區 | Prop: `bottomGap` (`default` 10px \| `primary` 20px) | 上方有 `28px` 從 `transparent` 漸變至 `--column` 的遮罩帶，按鈕本身永遠坐在實色底上不被洗淡 |
| `ToggleSwitch.vue` | 設定開關 | Props: `modelValue`, `label`；Emit: `update:modelValue` | `52×32px` 軌道＋`22px` 圓鈕（`translateX(20px)`），`role="switch"` |
| `DropdownSelect.vue` | 單選下拉選單 | Props: `options`, `modelValue`, `open`, `dividerMode` (`border` \| `hrule`), `maxWidth` | `36px` 觸發鈕；展開面板 `max-height: 280px`、`overscroll-behavior-y: contain`、隱藏原生捲軸並掛載 `ScrollThumb`；選項列按下**不縮放** |
| `PageScrollBar.vue` | 全頁自繪捲軸 | —（透過 `usePageScrollbar` 量測） | `4px` 圓角指示條；手機靠視窗右邊距 `3px`、上下距 `16px`；桌面置於欄內右距 `8px`、上下距 `32px` 避開 `28px` 圓角 |
| `ScrollThumb.vue` | 容器內自繪捲軸 | Props: `visible`, `dragging`, `length`, `offset`；Emits: `drag-start`, `drag-move`, `drag-end` | 用於 `DropdownSelect` 等內部捲動容器，開啟溢位即顯示 2 秒 |
| `BuildFooter.vue` | 頁尾署名與回報 | Prop: `feedback` (Boolean)；Emit: `open` | `LoadingView` 僅顯示作者列；`HomeView` 加顯示上方高亮回報提示列，皆開啟 `AboutSheet` |
| `AboutSheet.vue` | 底部彈出關於面板 | Prop: `open`；Emit: `close` | `role="dialog"`，讀取 `APP_CONFIG` 顯示原始碼、Issue、聯絡信箱與關閉鈕 |
| `CompletePanel.vue` | 練習／測驗結算面板 | Props: `mode` (`card` \| `quiz`), `results` | `quiz` 顯示十分位隨機 Emoji、對錯題數、正確率進度條與錯題清單（滿分附帶減動效安全的落花 Emoji）；`card` 顯示單一鞠躬 Emoji；底部 `60px` 返回主頁鈕 |
| `CopyLink.vue` | 分享連結小按鈕 | Prop: `itemId` | 靜音文字控制鈕，點擊派發 `link.copy` 後暫時顯示「已複製鏈接」1.6 秒 |
| `ToastBanner.vue` | 頂部通知膠囊 | Prop: `message` | 固定頂端置中 `role="status"`，從上方滑入淡出（僅用於答對提示等正向回饋） |

---

## 2. 全域 CSS 原語（`src/styles/app.css`）

- `.button.primary` / `.button.ghost`：預設 `min-height: 36px`、`border-radius: 10px`、按下 `scale(0.97)`。
- `.icon-button`：`48×48px`、`border-radius: 12px`、hover 套用 `--tint`。
- `.hrule`：獨立 `1px` 分隔線元件（`flex: 0 0 1px; height: 1px; background: var(--line);`），不受相鄰列 hover 底色或按下縮放影響。
- `.tag`：圓角膠囊資訊標籤（`border-radius: 999px; border: 1px solid var(--line);`）。

---

## 3. 標準畫面解剖圖（Screen Templates）

### 3.1 `loading`（啟動頁）

- **版面**：垂直 `justify-content: space-between` 撐滿 `dvh`。
- **上段**：置中 1:1 `docs/logo/logo.svg`（圓角 `24px`、微陰影）。
- **中段**：旋轉弧形 Spinner（`60×60px`、`15px` 環寬、`role="status"`、`aria-label="載入中"`）；若 `boot.error` 存在，替換為錯誤訊息與「重試」按鈕。
- **底段**：`BuildFooter`（無 `feedback` 行）＋ `AboutSheet`。

### 3.2 `home`（首頁）

- **右上角**：`Grip` 圖示鈕（`48×48px`）連結至 `APP_CONFIG.portalUrl`（方便多應用合集返回總入口）。
- **上段**：`SiteHead`（主標、副標 + `ThemeToggle`、說明副文）。
- **中段**：4 顆全寬 `60px` `.button.primary` 按鈕，間距 `16px`。
- **底段**：`BuildFooter`（含 `feedback`）＋ `AboutSheet`。

### 3.3 `picker`（課程與題型選擇器）

- **頂欄**：`TopBar`（靠左標題，無右側按鈕）。
- **單元區**：標題列（「單元」＋右對齊「全選／取消全選」）＋ 自適應網格 `repeat(auto-fill, minmax(64px, 1fr))`。
  - 未選中：白底細框；選中：`--accent` 填滿；無項目單元：`disabled` 透明淡化 `0.45`＋ hover 顯示 `.chip-tip`。
- **來源／目標區**（非閱讀器模式顯示）：
  - 來源：`DropdownSelect`（`divider-mode="border"`，行內 `border-bottom` 以 `background-clip: padding-box` 裁切）。
  - 目標：Wrap 網格 Chips；**與來源相同的類型強制鎖定停用**，透過 `tooltipShift()` 計算水平偏移避免超出窄螢幕左右邊界。
- **底部**：`StickyFooter`（`bottom-gap="primary"` 20px），內含 `50px` 開始按鈕；條件未滿足時按鈕本身顯示紅色外框透明底與提示文案。

### 3.4 `reader`（閱讀器）

- **頂欄**：`TopBar` ＋ 右側「目錄（`List`）」與「設定（`Settings`）」雙圖示鈕。
- **主體**：5 槽 `usePagingWindow`，`<= 550px` 支援左右滑動換頁，每個單元類型（`aspect-block`）之間以 `1px solid var(--line)` 上邊框分隔，無內縮卡片框或色塊背景；僅首個區塊顯示分類與課號標籤及 `CopyLink`。
- **底部**：`StickyFooter` 並排「上一個」與「下一個」（`50px`），端點自動 `disabled`。

### 3.5 `toc`（可搜尋目錄）

- **頂欄**：`TopBar` ＋ 右側「搜尋（`Search`）」切換鈕。
- **搜尋列**：`position: sticky; top: 48px;` 緊貼頂欄下方，內含 `44px` 輸入框與清除按鈕 `X`。
- **清單**：依課次分組，每列 `44px` 高、圓角 `10px`、`8px` 垂直間距；當前閱讀項目標記 `aria-current="true"` 並帶 `--accent-tint` 底色，開啟時自動捲動置中。

### 3.6 `card`（翻卡練習）

- **頂欄**：`TopBar`（標題動態顯示 `練習（n/total）`）＋ 右側設定齒輪。
- **主體**：9 槽 `usePagingWindow`，點擊執行 `240ms` 3D `rotateY(180deg)` 翻面；拖曳或落定中套用 `.card--no-turn` 維持純平面滑動；最後一張顯示「完成」，無論按「完成」或向右左滑都切換至 `CompletePanel`。

### 3.7 `quiz`（測驗）

- **頂欄**：`TopBar`（`測驗（n/total）`）＋ 設定齒輪。
- **作答區**：題幹詞彙 ＋ 問題句 → 輸入框（內建右置 `⌫` 退格鍵）與「檢查」按鈕。
  - 答對：頂部滑入 `ToastBanner`（「回答正確」）並立即進下一題。
  - 答錯：輸入框左右抖動 `320ms`（`@keyframes field-shake`）並變紅框，顯示倒數「再答錯 X 題就顯示答案」。
  - 錯滿次數：覆蓋虛擬鍵盤區顯示正解面板，鎖定輸入框與鍵盤，必須手動點擊「下一題」才會前進。
- **鍵盤區**：5 欄網格按鍵（`48px` 高），包含正確答案所有字元與隨機干擾字元。

### 3.8 `settings`（設定）

- **規則**：全頁使用 `.hrule` 作為列間分隔，嚴禁 `border-bottom`；展開的 `DropdownSelect` 使用 `divider-mode="hrule"`，且觸發列與展開面板之間不加 `.hrule`。
- **控制項**：支援下拉選單、鎖定式多選 Chip 網格、Segmented 1–5 數字選擇列、`ToggleSwitch` 與 `.row-note` 說明小字。

### 3.9 `showcase`（UI 元件規範展示頁）

- **用途**：內建於範本首頁的第一個入口，讓設計師與工程師直接在手機框內即時預覽淺／深色主題下的所有語意色票、字級、按鈕高度（36 / 50 / 60px）、禁用錯誤態、Switch、Dropdown、CopyLink、Toast、AboutSheet 與語意標籤。
