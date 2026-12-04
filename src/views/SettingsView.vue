<script setup>
import { computed, inject, ref } from 'vue'
import { ASPECTS } from '../study/sample-data.js'
import { REVEAL_CHOICES } from '../study/quiz.js'
import {
  LOCKED_DEFAULT_HINT,
  nextSelectAllDisplayAspects,
  selectAllDisplayLabel,
} from '../study/settings.js'
import TopBar from '../components/TopBar.vue'
import DropdownSelect from '../components/DropdownSelect.vue'
import ToggleSwitch from '../components/ToggleSwitch.vue'

const store = inject('store')
const session = store.session
const dropdownOpen = ref(false)

const mode = computed(() => session.mode)
const settings = computed(() => session.settings[session.mode])
const backScreen = computed(
  () => ({ reader: 'reader', card: 'card', quiz: 'quiz' })[session.mode] ?? 'home',
)
const displaySelectAllText = computed(() => selectAllDisplayLabel(settings.value.displayAspects))

function back() {
  store.send('nav.go', { screen: backScreen.value })
}

function patch(fields) {
  store.send('settings.patch', { patch: { [session.mode]: fields } })
}

function toggleDisplayAspect(aspectId) {
  if (aspectId === settings.value.defaultAspect) return
  const current = settings.value.displayAspects
  if (current.includes(aspectId)) {
    if (current.length === 1) return
    patch({ displayAspects: current.filter((id) => id !== aspectId) })
  } else {
    patch({ displayAspects: [...current, aspectId] })
  }
}

function selectAllDisplay() {
  patch({
    displayAspects: nextSelectAllDisplayAspects(
      settings.value.displayAspects,
      settings.value.defaultAspect,
    ),
  })
}
</script>

<template>
  <section class="settings">
    <TopBar title="設定" @back="back" />

    <template v-if="mode === 'reader'">
      <div class="row row--dropdown">
        <span class="row-label">預設顯示類型</span>
        <div class="row-control">
          <DropdownSelect
            v-model:open="dropdownOpen"
            :model-value="settings.defaultAspect"
            :options="ASPECTS"
            divider-mode="hrule"
            @update:model-value="(val) => patch({ defaultAspect: val })"
          />
        </div>
      </div>

      <span class="hrule" aria-hidden="true"></span>
      <div class="row row--stacked">
        <div class="row-head">
          <span class="row-label">選擇顯示的類型</span>
          <button class="text-button" type="button" @click="selectAllDisplay">
            {{ displaySelectAllText }}
          </button>
        </div>
        <div class="aspect-chips">
          <span v-for="aspect in ASPECTS" :key="aspect.id" class="chip-wrap">
            <button
              class="chip"
              :class="{
                'chip--on': settings.displayAspects.includes(aspect.id),
                'chip--locked': aspect.id === settings.defaultAspect,
              }"
              type="button"
              :disabled="aspect.id === settings.defaultAspect"
              :aria-pressed="settings.displayAspects.includes(aspect.id)"
              :aria-describedby="aspect.id === settings.defaultAspect ? 'hint-default-aspect' : undefined"
              @click="toggleDisplayAspect(aspect.id)"
            >
              {{ aspect.name }}
            </button>
            <span
              v-if="aspect.id === settings.defaultAspect"
              id="hint-default-aspect"
              class="chip-tip"
              aria-hidden="true"
            >
              {{ LOCKED_DEFAULT_HINT }}
            </span>
          </span>
        </div>
      </div>
    </template>

    <template v-if="mode === 'card'">
      <div class="row">
        <span class="row-label">一開始顯示分類標籤</span>
        <ToggleSwitch
          :model-value="settings.showCategory"
          label="一開始顯示分類標籤"
          @update:model-value="(val) => patch({ showCategory: val })"
        />
      </div>
    </template>

    <template v-if="mode === 'quiz'">
      <div class="row row--stacked">
        <div class="row-head">
          <span class="row-label">錯 {{ settings.revealAfter }} 題就顯示答案</span>
        </div>
        <div class="choice-chips">
          <button
            v-for="count in REVEAL_CHOICES"
            :key="count"
            class="choice"
            :class="{ 'choice--on': settings.revealAfter === count }"
            type="button"
            :aria-pressed="settings.revealAfter === count"
            :aria-label="`錯${count}題就顯示答案`"
            @click="patch({ revealAfter: count })"
          >
            {{ count }}
          </button>
        </div>
      </div>
      <span class="hrule" aria-hidden="true"></span>
      <div class="row">
        <span class="row-label">自動提交答案</span>
        <ToggleSwitch
          :model-value="settings.autoSubmit"
          label="自動提交答案"
          @update:model-value="(val) => patch({ autoSubmit: val })"
        />
      </div>
    </template>

    <span class="hrule" aria-hidden="true"></span>
    <div class="row">
      <span class="row-label">顯示補充說明／讀音</span>
      <ToggleSwitch
        :model-value="settings.showReading"
        label="顯示補充說明／讀音"
        @update:model-value="(val) => patch({ showReading: val })"
      />
    </div>

    <span class="hrule" aria-hidden="true"></span>
    <div class="row row--stacked">
      <div class="row-head">
        <span class="row-label">跳過錯誤的項目</span>
        <ToggleSwitch
          :model-value="settings.skipErrorItems"
          label="跳過錯誤的項目"
          @update:model-value="(val) => patch({ skipErrorItems: val })"
        />
      </div>
      <p class="row-note">
        跳過標記為不成立或僅供練習的項目（例如：第 2 課中的誤用示範條目）。
      </p>
    </div>
  </section>
</template>

<style scoped>
.settings {
  min-height: calc(100dvh - 64px);
  padding-bottom: max(10px, env(safe-area-inset-bottom));
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  min-height: 52px;
}

.row--dropdown {
  align-items: flex-start;
  padding: 8px 0 12px;
}

.row--dropdown .row-label {
  line-height: 36px;
  flex: 0 0 auto;
}

.row-control {
  flex: 0 1 56%;
  min-width: 150px;
}

.row-label {
  font-size: 0.95rem;
}

.row--stacked {
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: 8px;
  padding: 12px 0;
}

.row-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.row-note {
  margin: 0;
  font-size: 0.8rem;
  line-height: 1.5;
  color: var(--muted);
}

.choice-chips {
  display: flex;
  gap: 8px;
}

.choice {
  flex: 1;
  min-height: 36px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease;
}

.choice:hover {
  border-color: var(--accent);
}

.choice--on {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-ink);
  font-weight: 600;
}

.text-button {
  border: 0;
  background: transparent;
  color: var(--accent);
  font: inherit;
  font-size: 0.85rem;
  font-weight: 600;
  min-height: 32px;
  padding: 0 8px;
  cursor: pointer;
}

.aspect-chips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  gap: 8px;
}

.chip-wrap {
  position: relative;
  display: flex;
  min-width: 0;
}

.chip-tip {
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  z-index: 4;
  transform: translateX(-50%);
  padding: 4px 8px;
  border-radius: 8px;
  background: var(--tooltip);
  color: var(--tooltip-ink);
  font-size: 0.72rem;
  line-height: 1.35;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.16s ease;
}

.chip-wrap:hover .chip-tip,
.chip-wrap:focus-within .chip-tip {
  opacity: 1;
}

.chip {
  width: 100%;
  min-width: 0;
  min-height: 36px;
  padding: 0 6px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 0.8rem;
  line-height: 1.25;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease;
}

.chip:hover:not(:disabled) {
  border-color: var(--accent);
}

.chip--on {
  background: var(--accent);
  border-color: var(--accent);
  color: var(--accent-ink);
  font-weight: 600;
}

.chip--locked:disabled {
  color: var(--muted);
  background: transparent;
  border-color: var(--line);
  font-weight: 400;
  opacity: 0.45;
  cursor: default;
  pointer-events: none;
}

@media (max-width: 550px) {
  .settings {
    min-height: calc(100dvh - 20px);
  }
}
</style>
