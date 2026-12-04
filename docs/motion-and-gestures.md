# 動效、分頁視窗與手機手勢規範（Motion & Gestures）

本文件規範所有頁面轉場、滑動手勢、分頁視窗預掛載機制、自繪捲軸以及行動瀏覽器防誤觸守衛。相關純邏輯皆有對應單元測試覆蓋。

---

## 1. 緩動曲線與時間標準（Easing & Durations）

定義於 [`src/styles/app.css`](../src/styles/app.css) 與 [`src/ui/motion.js`](../src/ui/motion.js)：

| 用途 | 時長 | 緩動函數 / 權杖 | 設計意圖 |
|---|---|---|---|
| 畫面切換（`App.vue` `<transition name="screen">`） | `220ms` | `ease` | 平順淡入淡出，無空間位移動畫以免干擾使用者方向感 |
| 分頁落定（`slideRow` WAAPI） | `190ms` | `--ease-slide`: `cubic-bezier(0.4, 0.3, 0.5, 1)` | 承接手指放開時的殘餘速度減速落定，不回彈、不過衝 |
| 卡片 3D 翻面（`.card-inner`） | `240ms` | `--ease-turn`: `cubic-bezier(0.4, 0, 0.2, 1)` | 點擊觸發的柔和翻頁，起手略緩，不超過 `180deg` |
| 按鈕／元件回饋（`.button`, `.chip`, `.switch-knob`） | `140ms`–`180ms` | `ease` | 微幅縮放 `scale(0.97)` 或背景過渡 |
| 答錯輸入框抖動（`.field--shake`） | `320ms` | `ease` | 水平微幅左右震盪（`-6px → +6px → -4px → +4px → 0`） |
| 頂部 Toast 通知（`ToastBanner`） | `220ms` | `ease` | 從上方 `-64px` 滑入並停留 `1600ms` |
| 桌面背景漸層漂移（`background-drift`） | `30s` | `ease-in-out alternate` | 極慢速背景呼吸感，手機寬度（`<= 550px`）自動停用 |

---

## 2. 分頁滑動視窗（Paging Window）

實作於 [`src/ui/window.js`](../src/ui/window.js) 與 [`src/ui/paging-window.js`](../src/ui/paging-window.js)。

### 核心機制

1. **預掛載槽位數**：
   - 閱讀器（`READER_WINDOW`）：維持 **5 個** 預掛載槽位（前 2、當前 1、後 2）。
   - 翻卡練習（`CARD_WINDOW`）：維持 **9 個** 預掛載槽位（前 2、當前 1、後 6），支援高速連續翻卡。
2. **當前項目永遠位於第 3 槽（`CURRENT_SLOT = 2`, 0-based）**。
3. **固定間距 `PAGING_GAP = 24px`**：
   - 每個槽位定位為 `translateX(calc(${windowOffset(slot)}% + ${windowGap(slot)}px))`。
   - 翻頁時「直接交換狀態並以 `shiftWindow()` 頭尾增刪一格」，配合 `Vue :key="slotKey(at, slot)"`（以資料索引 `at` 當作 key，而非槽位序號），讓留存畫面的 DOM 節點完全不重繪。
4. **全寬溢出裁切**：
   - 手勢容器（`.reader-body` / `.card-stage`）透過負邊距 `margin-left: calc(-1 * var(--page-gutter))` 貼齊 `.column` 真正邊緣，使移出與移入的卡片緊貼螢幕邊緣滑動，靜止時隱藏鄰近槽位（`visibility: hidden`），滑動中才顯示（`visibility: visible`）。

---

## 3. 1:1 跟手拖曳與手勢閾值（Swipe & Drag）

實作於 [`src/ui/swipe.js`](../src/ui/swipe.js) 與 [`src/ui/drag.js`](../src/ui/drag.js)。

| 常數 / 規則 | 數值 | 說明 |
|---|---|---|
| `DRAG_AXIS_THRESHOLD` | `8px` | 指標移動超過 8px 才鎖定為水平（`'x'`）或垂直（`'y'`）手勢，避免誤搶頁面捲動 |
| `SWIPE_THRESHOLD` | `72px` | 放開手指時水平位移達 `±72px` 才判定換頁，否則平滑彈回原位（`settleBack`） |
| `GESTURE_MAX_WIDTH` | `550px` | 閱讀器在 `viewportWidth <= 550` 才啟用滑動換頁；桌面寬度保留文字選取複製功能，僅用底部按鈕換頁 |
| 邊界牆夾緊（Wall Clamp） | `0px` | 第一項往右拖（無上一頁）或閱讀器最後一項往左拖（無下一頁）時，`dragShift` 直接回傳 `0`，完全不跟手移動也不觸發回彈 |
| 同步像素繪製 | `paintRowOffset` | `pointermove` 直接寫入 `row.style.transform`，繞過 Vue 響應式排程延遲，實現真正 1:1 跟手 |
| 單步打斷策略 | `endSlide()` | 若使用者在 `190ms` 落定動畫期間再次按壓或連點，先終止舊動畫再執行新轉場，永不堆疊動畫 |
| 翻卡禁轉保護 | `.card--no-turn` | 拖曳或落定期間強制關閉 `.card-inner` 的 `rotateY` 過渡，確保翻頁永遠是純平面滑動 |

---

## 4. 自繪捲軸系統（Custom Scrollbars）

實作於 [`src/ui/scrollbar.js`](../src/ui/scrollbar.js)、[`src/ui/page-scrollbar.js`](../src/ui/page-scrollbar.js)、[`src/ui/element-thumb.js`](../src/ui/element-thumb.js)。

- **隱藏原生捲軸**：`scrollbar-width: none`（Firefox）與 `::-webkit-scrollbar { display: none }`（Chrome / Safari）。
- **整頁捲軸（`PageScrollBar.vue`）**：
  - 寬 `4px`，最小長度 `28px`，停止捲動 `1000ms` 後以 `160ms` 淡出。
  - 手機全出血版面：距離視窗右緣 `3px`，軌道上下各留 `16px`。
  - 桌面框線版面：距離 `.column` 內右緣 `8px`，軌道上下各留 `32px`（大於 `--radius: 28px`，確保不與圓角衝突）。
  - 細指標（滑鼠）：距離軌道 `24px` 內自動顯現（`isNearPageThumb`），具備左右各 `8px`、上下各 `6px` 隱形拖曳抓取區（`pointer-events: auto` + `setPointerCapture`）；觸控裝置維持純視覺提示不搶觸控。
- **下拉選單捲軸（`ScrollThumb.vue`）**：
  - 內縮 `4px`、最小長度 `24px`，展開清單若內容溢位立即顯示並在 `2000ms` 後淡出。

---

## 5. 行動裝置防誤觸與捲動守衛（Mobile Guards）

1. **防雙擊放大與延遲**：`index.html` 設定 `maximum-scale=1, user-scalable=no, viewport-fit=cover`，搭配 `html, body { touch-action: manipulation; }`。
2. **雙指縮放守衛（[`src/ui/zoom-guard.js`](../src/ui/zoom-guard.js)）**：
   僅在偵測為行動觸控裝置（`pointer: coarse` 且 `hover: none` 或行動 UA）時攔截 `gesturestart`、`gesturechange` 與多指 `touchmove`，**不影響桌面瀏覽器的 Ctrl/觸控板縮放與輔助放大工具**。
3. **iOS 邊界橡皮筋守衛（[`src/ui/scroll-guard.js`](../src/ui/scroll-guard.js)）**：
   - CSS 層：`html, body` 設定 `overscroll-behavior-y: none`；下拉選單設定 `overscroll-behavior-y: contain`。
   - JS 層：非被動（`passive: false`）`touchmove` 僅在單指垂直滑動且最近可捲動容器已達頂端／底端無法繼續消耗 `deltaY` 時才呼叫 `preventDefault()` 並將 `scrollTop` 貼齊邊界。完全不鎖死 `body`，長頁面慣性捲動與水平翻卡手勢皆不受影響。

---

## 6. 減少動態效果（`prefers-reduced-motion: reduce`）

開啟系統「減少動態效果」時，必須同時遵守以下規範：
- 背景停止漸層漂移動畫；`animation-duration: 0.001ms !important;`。
- 畫面切換縮短為 `140ms` 純淡入淡出。
- 分頁拖曳不跟隨手指移動，放開瞬間直接切換項目（`prefersReducedMotion()` 分支）。
- 翻卡 `rotateY` 無過渡動畫，點擊瞬間翻面。
- 測驗 100% 滿分的掉落 Emoji 特效（`.confetti`）隱藏不顯示。
- 載入頁面圓弧 Spinner 停止旋轉，改顯示靜態弧線。
