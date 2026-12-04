# 工程架構規範（Architecture）

本文件說明 `template-phone-study-ui` 的三層軟體架構、命令契約、Session 狀態結構、儲存隔離策略與靜態建置方式。

---

## 1. 三層架構總覽

```text
┌──────────────────────────────────────────────────────────┐
│  Views & Components (src/views/, src/components/)        │
│  薄 Vue 3 SFC：僅負責渲染 session 狀態與發送 store.send() │
└───────────────────────────┬──────────────────────────────┘
                            │ dispatch(session, id, params)
┌───────────────────────────▼──────────────────────────────┐
│  Command Layer (src/commands/*.js)                       │
│  參數驗證、enabled 檢查、呼叫純函式、就地變更 session      │
└───────────────────────────┬──────────────────────────────┘
                            │
┌───────────────────────────▼──────────────────────────────┐
│  Engine & Pure Domain (src/engine/, src/study/, src/ui/) │
│  無框架純函式：registry, settle, settings, quiz, window… │
└──────────────────────────────────────────────────────────┘
```

- **依賴注入（Dependency Injection）**：`localStorage` 配接器、資料載入器、亂數函式（`rng`）、剪貼簿寫入（`copyText`）皆從 `allSpecs(deps)` 注入，使所有命令與商業邏輯可在純 Node 環境下由 Vitest 直接測試，無需啟動瀏覽器。

---

## 2. 命令契約（Command Contract）

定義於 [`src/engine/registry.js`](../src/engine/registry.js)、[`src/engine/settle.js`](../src/engine/settle.js) 與 [`src/engine/errors.js`](../src/engine/errors.js)。

### 規格物件結構

```js
{
  id: 'domain.action',      // 非空唯一字串
  params: ['requiredKey'],  // 可選：缺少任一鍵值即回傳 missing-param
  enabled: (session, params) => boolean, // 可選：false 時拒絕執行並回傳 command-disabled
  run(session, params) { ... }           // 同步回傳值或非同步 Promise
}
```

### 統一回傳信封（Envelope）

`dispatch(session, id, params)` **永不拋出未捕獲例外**：
- 成功：`{ ok: true, result }`
- 失敗：`{ ok: false, error: { code, message, details? } }`

標準系統錯誤碼：
- `unknown-command`：未註冊的命令 ID
- `invalid-params`：參數型別或值域錯誤
- `missing-param`：缺少 `params` 陣列宣告的必要欄位
- `command-disabled`：`enabled()` 回傳 `false`
- `command-failed`：未預期錯誤
- 自訂業務錯誤碼（透過 `throw new CommandError(code, message, details)`）：`boot-failed`、`unit-empty`、`invalid-settings`、`no-items`、`quiz-no-item`、`invalid-index`。

---

## 3. Session 狀態模型（`src/engine/session.js`）

`createSession()` 回傳純物件，由 `src/ui/store.js` 包裝為 Vue `reactive()`：

```js
{
  screen: 'loading',      // 當前畫面 ID
  mode: 'reader',         // 'reader' | 'card' | 'quiz'
  boot: {
    checked: 0,
    total: 0,
    done: false,
    error: null,
    running: false,
  },
  units: [],              // Picker 用的精簡單元摘要 [{ unit, title, count, hasItems }]
  settings: defaultSettings(),
  theme: { value: 'light', source: 'system' },
  items: [],              // 當次練習／閱讀凍結清單
  index: 0,               // 當前項目索引
  flipped: false,         // 翻卡是否翻至背面
  answer: {               // 測驗當題狀態
    input: '',
    wrong: 0,
    revealed: false,
    verdict: null,
  },
  results: { correct: 0, wrong: 0, misses: [] },
  finished: false,
  lastCopiedUrl: null,
}
```

---

## 4. 儲存與命名空間隔離（Storage & Namespacing）

為避免同一 GitHub Pages 網域（例如 `https://<user>.github.io/<repo>/`）下不同學習專案互相覆蓋本機資料，所有儲存鍵統一由 [`src/config/app.js`](../src/config/app.js) 的 `APP_CONFIG.storagePrefix` 衍生：

- 主題偏好：`localStorage` key `${storagePrefix}-theme`（僅在使用者點擊 `ThemeToggle` 後寫入 `'light'` 或 `'dark'`）。
- 學習設定：`localStorage` key `${storagePrefix}-settings`（JSON 序列化；讀取時必經 `normalizeSettings()` 清洗未知欄位與非法數值，損毀時安全降級回預設值）。
- 若未來專案需儲存大型離線詞庫或音訊二進位檔，建議沿用同前綴建立 IndexedDB 資料庫（例如 `${storagePrefix}-dict` 與 `${storagePrefix}-audio`），並留意 Chrome 對 IndexedDB 資料庫名稱 64 ASCII bytes 的上限。

---

## 5. 建置與靜態部署

- **建置工具**：Vite 7 + `@vitejs/plugin-vue`。
- **輸出目錄**：`output/`（已列入 `.gitignore`）。
- **子路徑設定**：`vite.config.js` 設定 `base: '/<repo-name>/'`，使 GitHub Pages Project Site 正確載入資源。
- **自動化部署**：`.github/workflows/static.yml` 於推送至 `main` 分支時自動執行 `npm ci` → `npm test` → `npm run build` 並上傳 `./output` 至 GitHub Pages。
