# 新專案啟用指南（New Project Guide）

本指南說明如何以 `template-phone-study-ui` 作為基礎，快速啟動一個全新的手機優先學習應用專案。

---

## 步驟一：複製範本並初始化設定

將 `template-phone-study-ui` 複製為新專案目錄（例如 `study-my-new-topic`），完成以下四個設定點的更新：

1. **`package.json`**：將 `"name"` 改為新專案名稱。
2. **`vite.config.js`**：將 `BASE` 改為 `'/<新儲存庫名稱>/'`（保留前後斜線）。
3. **`index.html`**：更新 `<title>` 與 `<meta name="theme-color" content="...">`（建議與深色或淺色主背景協調）。
4. **`src/config/app.js`**：更新 `APP_CONFIG`：
   - `id` 與 `storagePrefix`（務必改成唯一字串，避免與其他 GitHub Pages 專案共用 `localStorage`）
   - `title`、`subtitle`、`lede`
   - `repoUrl`、`issuesUrl`、`contactEmail`
5. **`docs/logo/logo.svg`**：替換為新專案的 1:1 方形品牌圖示（若有需要亦可補充 `favicon.ico` / `apple-touch-icon.png`）。

---

## 步驟二：替換品牌配色（Re-skinning）

開啟 [`src/styles/app.css`](../src/styles/app.css)，依需求修改 `:root` 淺色與兩個深色區塊的語意權杖：

- 檢查 `--column`、`--surface`、`--surface-strong` 的層次對比。
- 檢查 `--accent` 與 `--accent-ink` 的可讀性（尤其深色模式下若使用高亮度強調色，`--accent-ink` 應改為深墨色）。
- 檢查 `--highlight`（句中強調）是否與 `--accent` 有足夠區分度，以及 `--note`（筆記）是否使用暖色或對比色。
- **絕對不要**在 `.vue` 或 `.js` 中寫入任何 `#hex` 或 `rgb()`，完成後執行 `npm test` 讓 `color-literal.test.js` 驗證通過。

---

## 步驟三：接入你的真實學習資料

本範本的範例資料位於 [`src/study/sample-data.js`](../src/study/sample-data.js)。實作真實專案時有兩種常見做法：

### A. 輕量靜態資料集（小於 ~100 KB）
1. 建立純資料模組或 JSON 檔，並依領域重新命名「類型（Aspects）」常數（例如日文單字可改為 `詞條 / 讀音 / 例句`；英語片語可改為 `原形 / 過去式 / 同義詞`）。
2. 在 [`src/commands/boot.js`](../src/commands/boot.js) 的 `loadUnits` 中載入資料，維持 `summarizeUnits()` 回傳 `{ unit, title, count, hasItems }` 給 `PickerView`。

### B. 大容量打包資料集（如 50 課詞庫 + IndexedDB 快取）
可完全參考 `game-japanese-katsuyou-basic` 的雙階段啟動模式：
1. 在建置期將多課 JSON 壓縮為單一 `dict/vol.bin`（ZIP 檔名改為 `.bin` 並以 `application/octet-stream` 提供服務，避免被瀏覽器下載外掛攔截），同時產生 `dict-manifest.json` 記錄每份資料的 SHA-256。
2. 在 `app.boot` 命令中逐課比對 IndexedDB 快取雜湊，僅下載並解壓缺少或損毀的條目，失敗時設定 `session.boot.error` 讓 `LoadingView` 的「重試」按鈕接手恢復。

---

## 步驟四：擴充新畫面與新命令

若需要新增如「文法學習目錄」、「發音朗讀」或「記憶白板」等專有功能，請嚴格遵循以下流程：

1. **先寫純邏輯與測試**：在 `src/study/` 新增純 `.js` 模組並附上 `.test.js`。
2. **註冊 Session 與命令**：
   - 在 `src/engine/session.js` 的 `SCREENS` 加入新畫面 ID。
   - 在 `src/commands/` 新增對應命令模組並註冊至 `src/commands/index.js`。
3. **建立薄視圖**：
   - 在 `src/views/` 建立新 `.vue` 畫面，使用 `TopBar`、`StickyFooter`、`ToggleSwitch`、`DropdownSelect` 等現成元件，並在 `src/App.vue` 的 `views` 映射表註冊。
4. **更新 `AGENTS.md`**：記錄新增的畫面、命令與儲存鍵，保持文件與程式碼一致。

---

## 步驟五：驗證與部署

```bash
npm install
npm test        # 確認單元測試 + 零字面色碼檢查全部通過
npm run build   # 確認 output/ 正常生成
npm run preview # 本機預覽打包後路徑與畫面表現
```

推送至 GitHub `main` 分支後，在儲存庫 **Settings → Pages → Source** 選擇 **GitHub Actions**，`.github/workflows/static.yml` 即會自動完成測試、建置與發佈。
