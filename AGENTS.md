# AGENTS.md — 開發與協作契約

本文件是基於 `template-phone-study-ui` 開發所有新專案時的**權威開發規範**。在修改或新增功能前，必須先閱讀對應的 `docs/*.md` 設計規範。

## 核心開發鐵則

1. **薄視圖原則（Thin Views）**：`.vue` 檔案只包含 `<template>`、極簡狀態綁定與 `<style scoped>`。所有商業邏輯、排序、篩選、計分與狀態判斷一律抽離至 `src/study/`、`src/ui/` 或 `src/commands/` 的純 `.js` 模組。
2. **單一命令通道（Single Command Dispatch）**：所有使用者可見的操作必須是具有 `{ id, params?, enabled?, run }` 的命令，透過 `store.send(id, params)`（底層呼叫 `registry.dispatch`）執行。UI 與自動化測試必須走同一條 `dispatch` 路徑。
3. **錯誤信封不拋例外**：命令一律回傳 `{ ok: true, result }` 或 `{ ok: false, error: { code, message, details? } }`（非同步命令回傳 Promise）。非法參數、空資料或瀏覽器儲存失敗時不可拋出未捕獲例外；主動拒絕請拋出 `CommandError`。
4. **零字面色碼原則**：`src/styles/app.css` 是全專案唯一允許出現 `#hex`、`rgb()`、`rgba()`、`hsl()`、`hsla()` 的地方。任何 `.vue`、`.js`（包含 `src/config/app.js` 與測試描述）均不可寫入字面色碼。`src/styles/color-literal.test.js` 會在每次 `npm test` 自動掃描並阻擋違規提交。
5. **設定頁面分隔線原則**：設定頁（`SettingsView.vue`）列與列之間使用獨立的 `<span class="hrule" aria-hidden="true"></span>` 元素，**不可**使用 `border-bottom`，且下拉選單按鈕列與展開面板之間不可放置 `.hrule`。
6. **禁止外部字型與動態後端**：使用系統 CJK 字體棧（`Hiragino Sans`, `Noto Sans TC`, `Noto Sans JP`, `sans-serif`），圖示全部透過 `lucide-vue-next` 在建置期內聯打包。不新增未經規範授權的後端 API、MCP 或運行時 CDN 依賴。
7. **禁止 `overflow-x: hidden` 破壞吸頂**：根節點與殼層使用 `overflow-x: clip` 裁切水平溢出，以確保 `.bar--sticky` 與 `StickyFooter` 的 `position: sticky` 正常運作。
8. **禁止名稱遮蔽全域 `window`**：在使用 `window.scrollTo` 或 `window.innerWidth` 的檔案（如 `ReaderView.vue`、`CardView.vue`）中，分頁視窗陣列命名為 `pagingSlotRow`，不可命名為 `window`。
9. **完成驗證**：每次提交或完成任務後，必須實際執行 `npm test` 與 `npm run build` 並確認全數通過。

## 畫面清單（9 個標準畫面）

| Screen ID | Vue 檔案 | 用途 |
|---|---|---|
| `loading` | `src/views/LoadingView.vue` | 啟動載入、品牌圖示、弧形 Spinner 與失敗重試 |
| `home` | `src/views/HomeView.vue` | 三行標頭、主題切換鈕、四個 60px 主入口、Portal 連結與頁尾 |
| `picker` | `src/views/PickerView.vue` | 單元 Chip 網格（含空課鎖定提示）、來源／目標類型選擇、底部主按鈕 |
| `reader` | `src/views/ReaderView.vue` | 5 槽分頁視窗閱讀器、分享複製、例句高亮、用法筆記與上下翻頁 |
| `toc` | `src/views/TocView.vue` | 吸頂搜尋列、即時紅字高亮篩選、分組目錄列與當前項目定位 |
| `card` | `src/views/CardView.vue` | 9 槽分頁視窗、3D `rotateY` 翻卡、最後一張「完成」與結算面板 |
| `quiz` | `src/views/QuizView.vue` | 題幹、輸入框＋退格鍵、答錯抖動紅框、虛擬鍵盤、手動揭曉面板與 Toast |
| `settings` | `src/views/SettingsView.vue` | 模式專屬設定：下拉選單、鎖定多選 Chips、Segmented Choice、開關與說明 |
| `showcase` | `src/views/ShowcaseView.vue` | 即時互動 UI 元件與設計權杖展示頁（方便即時檢視淺色／深色表現） |

## 命令總覽（16 個內建命令）

| Command ID | 所在模組 | 職責 |
|---|---|---|
| `app.boot` | `src/commands/boot.js` | 初始化單元摘要、設定 `boot.checked` / `boot.total` / `boot.error` |
| `nav.go` | `src/commands/nav.js` | 切換 `session.screen` 與可選 `session.mode` |
| `theme.toggle` | `src/commands/theme.js` | 切換淺／深色主題，鎖定 `source: 'user'` 並寫入儲存 |
| `picker.toggleUnit` | `src/commands/picker.js` | 勾選／取消單一單元（空單元回傳 `unit-empty` 錯誤） |
| `picker.selectAllUnits` | `src/commands/picker.js` | 全選或全取消所有有效單元（自動略過空單元） |
| `settings.patch` | `src/commands/settings.js` | 驗證欄位白名單、正規化關聯限制並寫入 `localStorage` |
| `study.start` | `src/commands/study.js` | 檢查 `canStart`，建立當次 `items` 清單並進入對應學習畫面 |
| `study.finish` | `src/commands/study.js` | 結束當次練習並顯示 `CompletePanel` |
| `reader.next` / `reader.prev` / `reader.goto` | `src/commands/reader.js` | 閱讀器上下切換（邊界夾緊）與目錄跳轉 |
| `card.flip` / `card.next` / `card.prev` | `src/commands/card.js` | 翻面及上下切換卡片（切換後自動翻回正面） |
| `quiz.input` / `quiz.submit` / `quiz.advance` | `src/commands/quiz.js` | 測驗輸入（含自動提交）、批改計分、揭曉與手動進下一題 |
| `link.copy` | `src/commands/link.js` | 複製深層連結 URL 並更新 `session.lastCopiedUrl` |

## 驗收檢查清單

- [ ] `npm test` 所有測試檔案與測試案例 100% 通過（含 `color-literal.test.js`）。
- [ ] `npm run build` 無錯誤並產出 `output/index.html` 與 `output/assets/`。
- [ ] `<= 550px` 寬度下為全出血單欄、無側邊陰影、無水平捲軸。
- [ ] `> 550px` 寬度下為 `480px` 置中圓角欄（`28px`），閱讀器停用水平滑動手勢以保留選字。
- [ ] 切換深色模式後所有文字、邊框、提示氣泡、開關與標籤皆具高對比度且無硬編碼色碼。
