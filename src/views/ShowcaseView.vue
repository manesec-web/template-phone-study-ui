<script setup>
import { inject, onBeforeUnmount, ref } from 'vue'
import { ASPECTS } from '../study/sample-data.js'
import TopBar from '../components/TopBar.vue'
import ThemeToggle from '../components/ThemeToggle.vue'
import ToggleSwitch from '../components/ToggleSwitch.vue'
import DropdownSelect from '../components/DropdownSelect.vue'
import CopyLink from '../components/CopyLink.vue'
import ToastBanner from '../components/ToastBanner.vue'
import AboutSheet from '../components/AboutSheet.vue'

const store = inject('store')
const sampleSwitch = ref(true)
const sampleDropdown = ref('basic')
const sheetOpen = ref(false)
const toastMessage = ref('')
let toastTimer = null

const swatches = [
  { token: '--ink', label: '主文字 --ink' },
  { token: '--ink-soft', label: '次文字 --ink-soft' },
  { token: '--muted', label: '弱文字 --muted' },
  { token: '--column', label: '欄底 --column' },
  { token: '--surface', label: '卡片 --surface' },
  { token: '--surface-strong', label: '浮起 --surface-strong' },
  { token: '--accent', label: '主色 --accent' },
  { token: '--highlight', label: '句中強調 --highlight' },
  { token: '--note', label: '筆記 --note' },
  { token: '--error', label: '錯誤 --error' },
  { token: '--success', label: '成功 --success' },
  { token: '--tooltip', label: '提示底 --tooltip' },
]

function back() {
  store.send('nav.go', { screen: 'home' })
}

function triggerToast() {
  toastMessage.value = '回答正確'
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toastMessage.value = ''
  }, 1600)
}

onBeforeUnmount(() => clearTimeout(toastTimer))
</script>

<template>
  <section class="showcase">
    <TopBar title="UI 元件規範" @back="back">
      <template #right>
        <div class="showcase-theme">
          <ThemeToggle />
        </div>
      </template>
    </TopBar>

    <div class="showcase-body">
      <section class="group">
        <h2 class="group-title">色彩權杖（Tokens）</h2>
        <div class="swatch-grid">
          <div v-for="item in swatches" :key="item.token" class="swatch-card">
            <span class="swatch-dot" :style="{ background: `var(${item.token})` }"></span>
            <span class="swatch-label">{{ item.label }}</span>
          </div>
        </div>
      </section>

      <span class="hrule" aria-hidden="true"></span>

      <section class="group">
        <h2 class="group-title">字級階梯（Typography）</h2>
        <p class="type-xl">主詞彙展示 2.2rem / 700</p>
        <p class="type-lg">面板標題 1.3rem / 600</p>
        <p class="type-md">內文與解釋 1rem / 400</p>
        <p class="type-sm">標籤與輔助說明 0.82rem</p>
      </section>

      <span class="hrule" aria-hidden="true"></span>

      <section class="group">
        <h2 class="group-title">按鈕高度規範（36 / 50 / 60px）</h2>
        <div class="btn-stack">
          <button class="button primary btn-60" type="button">首頁／完成主按鈕（60px）</button>
          <button class="button primary btn-50" type="button">底部動作按鈕（50px）</button>
          <div class="btn-row">
            <button class="button primary" type="button">標準主要（36px）</button>
            <button class="button ghost" type="button">標準幽靈（36px）</button>
          </div>
          <button class="button primary btn-50 btn-invalid" type="button" disabled>
            禁用錯誤提醒樣式（紅框透明底）
          </button>
        </div>
      </section>

      <span class="hrule" aria-hidden="true"></span>

      <section class="group">
        <h2 class="group-title">互動元件（Switch / Dropdown / Copy / Toast / Sheet）</h2>
        <div class="demo-row">
          <span>切換開關（52×32px）</span>
          <ToggleSwitch v-model="sampleSwitch" label="示範開關" />
        </div>
        <div class="demo-block">
          <DropdownSelect v-model="sampleDropdown" :options="ASPECTS" divider-mode="hrule" />
        </div>
        <div class="demo-row">
          <CopyLink item-id="showcase" />
          <button class="button ghost" type="button" @click="triggerToast">顯示 Toast</button>
          <button class="button ghost" type="button" @click="sheetOpen = true">開啟 Sheet</button>
        </div>
      </section>

      <span class="hrule" aria-hidden="true"></span>

      <section class="group">
        <h2 class="group-title">語意標籤與提示卡片</h2>
        <div class="tag-row">
          <span class="tag">第1課</span>
          <span class="tag">核心分類</span>
          <span class="pill pill--purple">重點變化</span>
          <span class="pill pill--blue">＋補充</span>
          <span class="pill pill--amber">注意例外</span>
          <span class="pill pill--green">同形</span>
          <span class="pill pill--red">錯誤移除</span>
        </div>
      </section>
    </div>

    <ToastBanner :message="toastMessage" />
    <AboutSheet :open="sheetOpen" @close="sheetOpen = false" />
  </section>
</template>

<style scoped>
.showcase {
  min-height: calc(100dvh - 64px);
  padding-bottom: max(20px, env(safe-area-inset-bottom));
}

@media (max-width: 550px) {
  .showcase {
    min-height: calc(100dvh - 20px);
  }
}

.showcase-theme {
  width: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.showcase-body {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 8px;
}

.group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.group-title {
  margin: 0;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--muted);
}

.swatch-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.swatch-card {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
}

.swatch-dot {
  flex: 0 0 18px;
  width: 18px;
  height: 18px;
  border-radius: 6px;
  border: 1px solid var(--line);
}

.swatch-label {
  font-size: 0.76rem;
  color: var(--ink-soft);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.type-xl,
.type-lg,
.type-md,
.type-sm {
  margin: 0;
}

.type-xl {
  font-size: 1.8rem;
  font-weight: 700;
}

.type-lg {
  font-size: 1.3rem;
  font-weight: 600;
}

.type-md {
  font-size: 1rem;
}

.type-sm {
  font-size: 0.82rem;
  color: var(--ink-soft);
}

.btn-stack {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.btn-60 {
  min-height: 60px;
  font-weight: 600;
}

.btn-50 {
  min-height: 50px;
  font-weight: 600;
}

.btn-row {
  display: flex;
  gap: 8px;
}

.btn-row .button {
  flex: 1;
}

.btn-invalid:disabled {
  color: var(--error);
  background: transparent;
  border-color: var(--error);
  box-shadow: none;
  cursor: default;
}

.demo-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 44px;
}

.demo-block {
  width: 100%;
}

.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pill {
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
  border: 1px solid transparent;
}

.pill--purple {
  color: var(--tone-purple);
  background: var(--tone-purple-bg);
  border-color: var(--tone-purple-border);
}

.pill--blue {
  color: var(--tone-blue);
  background: var(--tone-blue-bg);
  border-color: var(--tone-blue-border);
}

.pill--amber {
  color: var(--tone-amber);
  background: var(--tone-amber-bg);
  border-color: var(--tone-amber-border);
}

.pill--green {
  color: var(--tone-green);
  background: var(--tone-green-bg);
  border-color: var(--tone-green-border);
}

.pill--red {
  color: var(--tone-red);
  background: var(--tone-red-bg);
  border-color: var(--tone-red-border);
}
</style>
