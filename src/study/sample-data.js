// Language-agnostic sample dataset demonstrating every UI pattern in the
// template: active units, empty disabled units (Units 3 & 7), multiple study
// aspects per item, highlighted sentences, usage notes, and error flags.

export const ASPECTS = [
  { id: 'basic', name: '基礎定義' },
  { id: 'extended', name: '進階變化' },
  { id: 'usage', name: '實戰應用' },
  { id: 'compare', name: '易混辨析' },
  { id: 'summary', name: '重點摘要' },
]

export function aspectName(id) {
  return ASPECTS.find((a) => a.id === id)?.name ?? id
}

export const SAMPLE_UNITS = [
  {
    unit: 1,
    title: '核心動作',
    items: [
      {
        id: 'u1-1',
        unit: 1,
        category: '高頻核心',
        aspects: {
          basic: {
            term: 'Focus',
            reading: 'fō-kəs',
            meaning: '專注；集中注意力於核心目標',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Keep your focus on one clear goal each day.', translation: '每天把專注力放在一個明確的目標上。', hit: 'focus' },
              { text: 'Short sessions help you focus without fatigue.', translation: '短時段練習能幫助你集中精神而不疲憊。', hit: 'focus' },
            ],
          },
          extended: {
            term: 'Focused',
            reading: 'fō-kəst',
            meaning: '專注的；目標明確的狀態',
            note: '常用於形容詞位置，表示進入深度學習或工作狀態。',
            errorFlag: false,
            sentences: [
              { text: 'Stay focused during the five-minute drill.', translation: '在五分鐘的練習期間保持專注。', hit: 'focused' },
            ],
          },
          usage: {
            term: 'Focus Mode',
            reading: 'fō-kəs mōd',
            meaning: '專注模式；排除干擾的單頁學習節奏',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Open Focus Mode before starting your review.', translation: '開始複習前先開啟專注模式。', hit: 'Focus Mode' },
            ],
          },
          compare: {
            term: 'Concentrate',
            reading: 'kän-sən-trāt',
            meaning: '全神貫注（強調心理投入強度）',
            note: '與 Focus 相比更強調長時間、高強度的精神集中。',
            errorFlag: false,
            sentences: [
              { text: 'Quiet spaces make it easier to concentrate.', translation: '安靜的空間讓人更容易全神貫注。', hit: 'concentrate' },
            ],
          },
          summary: {
            term: 'Focus = 單點突破',
            reading: '重點口訣',
            meaning: '一次一件事，降低認知負荷',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'One card at a time keeps focus sharp.', translation: '一次只看一張卡片能維持清晰的專注力。', hit: 'focus' },
            ],
          },
        },
      },
      {
        id: 'u1-2',
        unit: 1,
        category: '學習策略',
        aspects: {
          basic: {
            term: 'Recall',
            reading: 'ri-kôl',
            meaning: '主動回想；不看提示提取記憶',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Active recall strengthens memory far better than rereading.', translation: '主動回想比重複閱讀更能強化記憶。', hit: 'recall' },
            ],
          },
          extended: {
            term: 'Recalled',
            reading: 'ri-kôld',
            meaning: '已成功回想出的內容',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'She recalled the phrase immediately on the flashcard.', translation: '她看著閃卡立刻回想出了這個片語。', hit: 'recalled' },
            ],
          },
          usage: {
            term: 'Spaced Recall',
            reading: 'spāst ri-kôl',
            meaning: '間隔回想；隨遺忘曲線拉長複習間隔',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Use Spaced Recall to review units 1 through 5.', translation: '使用間隔回想複習第 1 到第 5 課。', hit: 'Spaced Recall' },
            ],
          },
          compare: {
            term: 'Recognize',
            reading: 'rek-əg-nīz',
            meaning: '被動認得（看到選項才想起來）',
            note: '小心混淆：認得不等於能主動寫出，測驗模式就是用來檢驗真正的回想。',
            errorFlag: false,
            sentences: [
              { text: 'Do not confuse recognize with true recall.', translation: '不要把被動認得與真正的主動回想混為一談。', hit: 'recognize' },
            ],
          },
          summary: {
            term: '先想再翻',
            reading: '記憶口訣',
            meaning: '翻卡前先停頓 2 秒思考答案',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Pause before you tap to boost recall.', translation: '點擊翻面前先停頓一下，能提升回想效果。', hit: 'recall' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 2,
    title: '節奏與習慣',
    items: [
      {
        id: 'u2-1',
        unit: 2,
        category: '習慣建立',
        aspects: {
          basic: {
            term: 'Habit',
            reading: 'hab-it',
            meaning: '習慣；每天自動重複的小行動',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'A five-minute habit beats a three-hour cram.', translation: '每天五分鐘的習慣勝過臨時抱佛腳三小時。', hit: 'habit' },
            ],
          },
          extended: {
            term: 'Habitual',
            reading: 'hə-bich-ə-wəl',
            meaning: '習慣性的；自然而然發生的',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Daily review soon becomes habitual.', translation: '每日複習很快就會變成自然習慣。', hit: 'habitual' },
            ],
          },
          usage: {
            term: 'Habit Loop',
            reading: 'hab-it lüp',
            meaning: '習慣迴圈：提示 → 行動 → 獎勵',
            note: '完成面板的正確率與慶祝表情符號就是給予即時正向回饋。',
            errorFlag: false,
            sentences: [
              { text: 'Finish a short set to close the habit loop.', translation: '完成一小組練習來完成習慣迴圈。', hit: 'habit loop' },
            ],
          },
          compare: {
            term: 'Habitly',
            reading: '誤用範例',
            meaning: '（非自然用法；僅作為錯誤標記樣本展示）',
            note: '錯誤範例說明：副詞應為 habitually，不應直接加 -ly；開啟「跳過錯誤的項目」可隱藏此類條目。',
            errorFlag: true,
            sentences: [],
          },
          summary: {
            term: '微習慣優先',
            reading: '行動原則',
            meaning: '把門檻降到隨時都能開始',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Small daily habits compound over months.', translation: '每天微小的好習慣會在數月後產生複利。', hit: 'habits' },
            ],
          },
        },
      },
    ],
  },
  // Empty unit to demonstrate disabled unit chips & tooltip hints
  { unit: 3, title: '綜合複習（無條目）', items: [] },
  {
    unit: 4,
    title: '空間與介面',
    items: [
      {
        id: 'u4-1',
        unit: 4,
        category: '介面設計',
        aspects: {
          basic: {
            term: 'Gesture',
            reading: 'jes-chər',
            meaning: '手勢；滑動或點擊的直覺操作',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Swipe left as a natural gesture for the next page.', translation: '向左滑動是前往下一頁的自然手勢。', hit: 'gesture' },
            ],
          },
          extended: {
            term: 'Gestural',
            reading: 'jes-chə-rəl',
            meaning: '手勢驅動的；跟隨手指移動的',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'The card strip tracks gestural input one-to-one.', translation: '卡片列會以 1:1 比例跟隨手勢移動。', hit: 'gestural' },
            ],
          },
          usage: {
            term: 'Swipe Gate',
            reading: 'swīp gāt',
            meaning: '手勢寬度閾值（<= 550px 啟用滑動，桌面保留選字）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Desktop layouts disable the swipe gate so text stays selectable.', translation: '桌面版停用滑動手勢，讓文字保持可選取與複製。', hit: 'swipe gate' },
            ],
          },
          compare: {
            term: 'Scroll',
            reading: 'skrōl',
            meaning: '垂直捲動（與水平翻頁互不搶奪）',
            note: '透過 8px 軸向判定，垂直閱讀與水平翻頁各自獨立。',
            errorFlag: false,
            sentences: [
              { text: 'Vertical scroll remains smooth inside long lessons.', translation: '長篇課程內的垂直捲動依然順暢。', hit: 'scroll' },
            ],
          },
          summary: {
            term: '手勢不驚訝',
            reading: '動效原則',
            meaning: '1:1 跟手、不回彈、不閃爍',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Every gesture settles once and stays still.', translation: '每次手勢滑動只落定一次，落定後保持靜止。', hit: 'gesture' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 5,
    title: '視覺層次',
    items: [
      {
        id: 'u5-1',
        unit: 5,
        category: '設計系統',
        aspects: {
          basic: {
            term: 'Token',
            reading: 'tō-kən',
            meaning: '設計權杖；集中管理色彩與動效的變數',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Every colour in this template comes from a CSS token.', translation: '本範本中的每個顏色都來自 CSS 設計權杖。', hit: 'token' },
            ],
          },
          extended: {
            term: 'Tokenized',
            reading: 'tō-kə-nīzd',
            meaning: '已權杖化的；可一鍵切換淺色與深色主題',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'A tokenized stylesheet prevents dark-mode regressions.', translation: '權杖化的樣式表能避免深色模式出現遺漏。', hit: 'tokenized' },
            ],
          },
          usage: {
            term: 'Semantic Token',
            reading: 'si-man-tik tō-kən',
            meaning: '語意權杖（如 --ink, --accent, --note, --error）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Bind usage notes to the semantic token for clarity.', translation: '將用法筆記綁定語意權杖以維持視覺清晰度。', hit: 'semantic token' },
            ],
          },
          compare: {
            term: 'Literal',
            reading: 'lit-ər-əl',
            meaning: '硬編碼字面色值（範本測試會自動攔截）',
            note: '自動化測試 color-literal.test.js 會確保 app.css 以外沒有任何色碼字面值。',
            errorFlag: false,
            sentences: [
              { text: 'Avoid any literal colour inside component files.', translation: '避免在元件檔案中寫入任何字面色值。', hit: 'literal' },
            ],
          },
          summary: {
            term: '集中控色',
            reading: '規範核心',
            meaning: '所有配色只存在 app.css',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Change one token file to re-theme the whole app.', translation: '只需修改一個權杖檔案就能為整個應用換膚。', hit: 'token' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 6,
    title: '結構與規範',
    items: [
      {
        id: 'u6-1',
        unit: 6,
        category: '架構契約',
        aspects: {
          basic: {
            term: 'Command',
            reading: 'kə-mand',
            meaning: '命令；所有使用者動作的統一入口',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Views call dispatch with a command id and plain params.', translation: '視圖透過命令 ID 與純參數呼叫 dispatch。', hit: 'command' },
            ],
          },
          extended: {
            term: 'Dispatch',
            reading: 'dis-pach',
            meaning: '派發；統一回傳 { ok, result | error } 結果信封',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Tests and buttons invoke the exact same dispatch path.', translation: '測試與按鈕介面呼叫完全相同的 dispatch 路徑。', hit: 'dispatch' },
            ],
          },
          usage: {
            term: 'Thin View',
            reading: 'thin vyü',
            meaning: '薄視圖原則：.vue 檔案只負責排版與樣式',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Keep business logic out of your thin view templates.', translation: '將商業邏輯抽離出你的薄視圖模板之外。', hit: 'thin view' },
            ],
          },
          compare: {
            term: 'Side Effect',
            reading: 'sīd i-fekt',
            meaning: '外部副作用（localStorage / DOM / Clipboard），應封裝為可注入配接器',
            note: '配接器注入讓 Node 測試無需瀏覽器也能完整驗證狀態轉移。',
            errorFlag: false,
            sentences: [
              { text: 'Isolate every side effect behind a small adapter.', translation: '將每個外部副作用隔離在輕量的配接器之後。', hit: 'side effect' },
            ],
          },
          summary: {
            term: '三層分離',
            reading: '工程準則',
            meaning: 'Engine × Commands × Thin Views',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Clean command boundaries scale across future projects.', translation: '清晰的命令邊界能輕鬆擴展到未來所有專案。', hit: 'command' },
            ],
          },
        },
      },
    ],
  },
  // Second empty unit to verify non-contiguous disabled chips
  { unit: 7, title: '擴充保留（無條目）', items: [] },
  {
    unit: 8,
    title: '測驗與檢核',
    items: [
      {
        id: 'u8-1',
        unit: 8,
        category: '評量機制',
        aspects: {
          basic: {
            term: 'Prompt',
            reading: 'prämpt',
            meaning: '題幹提示；清楚呈現題目與問題句',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'A concise prompt keeps the quiz screen uncluttered.', translation: '簡潔的題幹能讓測驗畫面保持乾淨不雜亂。', hit: 'prompt' },
            ],
          },
          extended: {
            term: 'Reveal',
            reading: 'ri-vēl',
            meaning: '揭曉答案；錯滿設定次數後覆蓋鍵盤區顯示正解',
            note: '揭曉正解後絕不自動跳題，必須由使用者按下「下一題」確認。',
            errorFlag: false,
            sentences: [
              { text: 'The reveal panel waits for the learner to tap next.', translation: '揭曉答案面板會等待學習者自行點擊下一題。', hit: 'reveal' },
            ],
          },
          usage: {
            term: 'Auto Submit',
            reading: 'ô-tō səb-mit',
            meaning: '自動提交；輸入命中正解時立即判定通過',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Enable Auto Submit for faster mobile quiz pacing.', translation: '開啟自動提交可加快手機端測驗的作答節奏。', hit: 'Auto Submit' },
            ],
          },
          compare: {
            term: 'Toast',
            reading: 'tōst',
            meaning: '頂部輕提示（「回答正確」），錯題則改用輸入框抖動 + 紅框',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Only correct answers trigger the top toast banner.', translation: '只有答對時才會觸發頂部輕提示橫幅。', hit: 'toast' },
            ],
          },
          summary: {
            term: '錯題停留',
            reading: '評量原則',
            meaning: '錯三次看正解，手動確認再進下一題',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Never auto-advance past a reveal screen.', translation: '永遠不要在答案揭曉後自動跳轉離開。', hit: 'reveal' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 9,
    title: '瀏覽與搜尋',
    items: [
      {
        id: 'u9-1',
        unit: 9,
        category: '導覽體驗',
        aspects: {
          basic: {
            term: 'Filter',
            reading: 'fil-tər',
            meaning: '即時篩選；依關鍵字或課號快速縮窄清單',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Type a unit number to filter the directory in place.', translation: '輸入課號即可原地篩選目錄列表。', hit: 'filter' },
            ],
          },
          extended: {
            term: 'Highlight',
            reading: 'hī-līt',
            meaning: '命中標記；將符合字串以錯誤色強調顯示',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Matching letters receive an inline error-colour highlight.', translation: '符合的字母會套用行內錯誤色高亮。', hit: 'highlight' },
            ],
          },
          usage: {
            term: 'Sticky Bar',
            reading: 'stik-ē bär',
            meaning: '吸頂導覽列；標題與搜尋框始終固定於視窗頂部',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'The sticky bar stays opaque using the column background.', translation: '吸頂列使用主欄底色保持不透明遮罩效果。', hit: 'sticky bar' },
            ],
          },
          compare: {
            term: 'Transient',
            reading: 'tran-zē-ənt',
            meaning: '暫態搜尋（離開目錄即清空，不污染持久化設定）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Search queries stay transient and reset on exit.', translation: '搜尋關鍵字保持暫態，離開頁面即重設。', hit: 'transient' },
            ],
          },
          summary: {
            term: '一鍵直達',
            reading: '目錄規範',
            meaning: '點擊列即跳轉並自動捲動至當前位置',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Opening the directory scrolls the active row into view.', translation: '打開目錄時會自動將目前項目捲動到視野中。', hit: 'directory' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 10,
    title: '無障礙與減動效',
    items: [
      {
        id: 'u10-1',
        unit: 10,
        category: '包容性設計',
        aspects: {
          basic: {
            term: 'Reduced Motion',
            reading: 'ri-düst mō-shən',
            meaning: '減少動態效果；尊重系統 prefers-reduced-motion 偏好',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Under reduced motion, card flips and page turns switch instantly.', translation: '在減少動態效果模式下，翻卡與換頁會立即切換。', hit: 'reduced motion' },
            ],
          },
          extended: {
            term: 'Contrast',
            reading: 'kän-trast',
            meaning: '對比度；淺色與深色模式均維持清晰可讀',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Inverse tooltip tokens preserve contrast in both themes.', translation: '反轉提示權杖在兩種主題下都能維持高對比。', hit: 'contrast' },
            ],
          },
          usage: {
            term: 'Hit Target',
            reading: 'hit tär-gət',
            meaning: '觸控熱區（標準 36px–60px，圖示鈕固定 48×48px）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Keep every icon hit target at least 48px square.', translation: '保持每個圖示按鈕的觸控熱區至少為 48px 正方形。', hit: 'hit target' },
            ],
          },
          compare: {
            term: 'Safe Area',
            reading: 'sāf er-ē-ə',
            meaning: '安全區域（透過 env(safe-area-inset-*) 避開瀏海與底部指示條）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Sticky footers respect the device safe area inset.', translation: '吸底工具列會自動尊重裝置的安全區域邊距。', hit: 'safe area' },
            ],
          },
          summary: {
            term: '穩重可及',
            reading: '設計底線',
            meaning: '動畫可關、熱區夠大、語意清楚',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Accessible controls benefit every mobile learner.', translation: '無障礙友善的控制元件能讓每位手機學習者受益。', hit: 'Accessible' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 11,
    title: '儲存與離線',
    items: [
      {
        id: 'u11-1',
        unit: 11,
        category: '資料持久',
        aspects: {
          basic: {
            term: 'Persist',
            reading: 'pər-sist',
            meaning: '持久化儲存；設定與課程選擇自動記於裝置本機',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Settings persist locally without requiring an account.', translation: '無需註冊帳號，設定即自動保存於本機裝置。', hit: 'persist' },
            ],
          },
          extended: {
            term: 'Namespace',
            reading: 'nām-spās',
            meaning: '命名空間前綴；避免同網域多個 GitHub Pages 專案互相覆蓋',
            note: '請務必在 src/config/app.js 修改 storagePrefix，例如 my-next-study-app。',
            errorFlag: false,
            sentences: [
              { text: 'Use a unique storage namespace for every deployed app.', translation: '為每個部署的應用設定獨立的儲存命名空間。', hit: 'namespace' },
            ],
          },
          usage: {
            term: 'Fallback',
            reading: 'fôl-bak',
            meaning: '安全降級；JSON 損毀或無痕模式寫入失敗時不崩潰',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Corrupt storage safely triggers a clean default fallback.', translation: '儲存資料損毀時會安全地降級回預設值。', hit: 'fallback' },
            ],
          },
          compare: {
            term: 'Cache',
            reading: 'kash',
            meaning: '快取層（未來擴充大容量詞庫時可對接 IndexedDB）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Large datasets can plug into an IndexedDB cache on boot.', translation: '大型資料集可在啟動時接入 IndexedDB 快取。', hit: 'cache' },
            ],
          },
          summary: {
            term: '零帳號啟動',
            reading: '產品哲學',
            meaning: '打開即用、資料留在本機',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Zero sign-in friction lets learners start in seconds.', translation: '零登入阻力讓學習者在幾秒內就能開始練習。', hit: 'learners' },
            ],
          },
        },
      },
    ],
  },
  {
    unit: 12,
    title: '發佈與擴展',
    items: [
      {
        id: 'u12-1',
        unit: 12,
        category: '部署交付',
        aspects: {
          basic: {
            term: 'Deploy',
            reading: 'di-ploi',
            meaning: '部署發佈；建置靜態產物至 output/ 並推送至 Pages',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Push to main to deploy the static bundle automatically.', translation: '推送至 main 分支即可自動部署靜態打包產物。', hit: 'deploy' },
            ],
          },
          extended: {
            term: 'Base Path',
            reading: 'bās path',
            meaning: '子路徑前綴（vite.config.js 中的 BASE 常數）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Match the Vite base path with your repository name.', translation: '確保 Vite 的 base 路徑與儲存庫名稱一致。', hit: 'base path' },
            ],
          },
          usage: {
            term: 'Template',
            reading: 'tem-plit',
            meaning: '範本骨架；作為所有未來行動端學習工具的起點',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Clone this template to launch your next study project fast.', translation: '複製此範本即可快速啟動你的下一個學習專案。', hit: 'template' },
            ],
          },
          compare: {
            term: 'Prototype',
            reading: 'prō-tə-tīp',
            meaning: '一次性原型（與經過測試驗證的正式範本不同）',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'A tested template saves days compared to a raw prototype.', translation: '相較於草率原型，經過測試的範本能省下數天工時。', hit: 'template' },
            ],
          },
          summary: {
            term: '開箱即用',
            reading: '範本價值',
            meaning: 'UI 規範、手勢、主題與測試一次到位',
            note: null,
            errorFlag: false,
            sentences: [
              { text: 'Ship polished mobile study apps from a solid template.', translation: '從穩固的範本出發，交付精緻的行動學習應用。', hit: 'template' },
            ],
          },
        },
      },
    ],
  },
]

export function summarizeUnits(units = SAMPLE_UNITS) {
  return units.map((u) => ({
    unit: u.unit,
    title: u.title,
    count: u.items.length,
    hasItems: u.items.length > 0,
  }))
}
