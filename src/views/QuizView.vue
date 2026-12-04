<script setup>
import { computed, inject, onBeforeUnmount, ref } from 'vue'
import { Settings as SettingsIcon } from 'lucide-vue-next'
import { aspectName } from '../study/sample-data.js'
import { buildQuizKeys, missHint, revealAfterFor } from '../study/quiz.js'
import { typingEdits } from '../ui/typing.js'
import TopBar from '../components/TopBar.vue'
import CompletePanel from '../components/CompletePanel.vue'
import ToastBanner from '../components/ToastBanner.vue'

const store = inject('store')
const session = store.session
const toast = ref('')
const shaking = ref(false)
let toastTimer = null
let shakeTimer = null

const item = computed(() => session.items[session.index] ?? null)
const showReading = computed(() => session.settings.quiz.showReading)
const answer = computed(() => session.answer)
const keys = computed(() => buildQuizKeys(item.value?.target?.term ?? ''))
const canCheck = computed(
  () => !answer.value.revealed && answer.value.input.trim() !== '',
)
const hint = computed(() => {
  if (answer.value.revealed || answer.value.wrong === 0) return null
  return missHint(answer.value.wrong, revealAfterFor(session.settings.quiz))
})

function announce(result) {
  if (!result || !result.ok) return
  const status = result.result?.status
  if (!status) return
  if (status === 'correct') showToast('回答正確')
  else shake()
}

function shake() {
  shaking.value = false
  requestAnimationFrame(() => {
    shaking.value = true
  })
  clearTimeout(shakeTimer)
  shakeTimer = setTimeout(() => {
    shaking.value = false
  }, 360)
}

function showToast(text) {
  toast.value = text
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    toast.value = ''
  }, 1600)
}

function pressKey(ch) {
  if (answer.value.revealed) return
  announce(store.send('quiz.input', { op: 'append', text: ch }))
}

function onBackspace() {
  if (answer.value.revealed) return
  store.send('quiz.input', { op: 'backspace' })
}

function onInput(event) {
  const current = answer.value.input
  const next = event.target.value
  if (answer.value.revealed) {
    event.target.value = current
    return
  }
  const edits = typingEdits(current, next)
  let last = null
  for (const edit of edits) last = store.send('quiz.input', edit)
  if (last) announce(last)
  event.target.value = session.answer.input
}

function check() {
  if (!canCheck.value) return
  announce(store.send('quiz.submit'))
}

function next() {
  store.send('quiz.advance')
}

function back() {
  store.send('nav.go', { screen: 'picker' })
}

function openSettings() {
  store.send('nav.go', { screen: 'settings' })
}

onBeforeUnmount(() => {
  clearTimeout(toastTimer)
  clearTimeout(shakeTimer)
})
</script>

<template>
  <section class="quiz">
    <TopBar
      :title="session.items.length ? `測驗（${session.index + 1}/${session.items.length}）` : '測驗'"
      @back="back"
    >
      <template #right>
        <button class="icon-button" type="button" aria-label="設定" @click="openSettings">
          <SettingsIcon :size="22" aria-hidden="true" />
        </button>
      </template>
    </TopBar>

    <div v-if="item && !session.finished" class="quiz-body">
      <div class="prompt">
        <div class="word">{{ item.source.term }}</div>
        <p v-if="showReading && item.source.reading" class="reading">{{ item.source.reading }}</p>
        <p class="question">「{{ aspectName(item.targetAspect) }}」的目標詞彙是什麼？</p>
      </div>

      <div class="answer-row">
        <div
          class="field"
          :class="{ 'field--error': answer.verdict === 'wrong', 'field--shake': shaking }"
        >
          <input
            class="answer-input"
            type="text"
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            :value="answer.input"
            :disabled="answer.revealed"
            aria-label="答案"
            @input="onInput"
            @keydown.enter.prevent="check"
          />
          <button
            class="field-backspace"
            type="button"
            aria-label="刪除"
            :disabled="answer.revealed"
            @click="onBackspace"
          >
            ⌫
          </button>
        </div>
        <button
          class="button primary check-button"
          type="button"
          :disabled="!canCheck"
          @click="check"
        >
          檢查
        </button>
      </div>

      <p v-if="hint" class="miss-hint" role="status">{{ hint }}</p>

      <div class="keyboard-area">
        <div class="keyboard" :class="{ 'keyboard--locked': answer.revealed }">
          <button
            v-for="(key, index) in keys"
            :key="`${index}-${key}`"
            class="key"
            type="button"
            :disabled="answer.revealed"
            @click="pressKey(key)"
          >
            {{ key }}
          </button>
        </div>

        <div v-if="answer.revealed" class="reveal">
          <p class="reveal-label">答案</p>
          <div class="reveal-word">{{ item.target.term }}</div>
          <p v-if="item.target.reading" class="reveal-reading">{{ item.target.reading }}</p>
          <p class="reveal-meaning">{{ item.target.meaning }}</p>
          <button class="button primary next-button" type="button" @click="next">
            下一題
          </button>
        </div>
      </div>
    </div>

    <CompletePanel v-if="session.finished" mode="quiz" :results="session.results" />

    <ToastBanner :message="toast" />
  </section>
</template>

<style scoped>
.quiz {
  display: flex;
  flex-direction: column;
  min-height: calc(100dvh - 64px);
  position: relative;
  padding-bottom: max(10px, env(safe-area-inset-bottom));
}

@media (max-width: 550px) {
  .quiz {
    min-height: calc(100dvh - 20px);
  }
}

.prompt {
  margin: 14px 0 18px;
}

.word {
  font-size: 2.2rem;
  font-weight: 700;
  line-height: 1.25;
}

.reading {
  margin: 4px 0 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.question {
  margin: 8px 0 0;
  font-size: 1rem;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
}

.answer-row {
  display: flex;
  align-items: stretch;
  gap: 10px;
}

.field {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  padding-right: 44px;
}

.field--error {
  border-color: var(--error);
}

.field--error .answer-input {
  color: var(--error);
}

.field--shake {
  animation: field-shake 320ms ease;
}

@keyframes field-shake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-6px); }
  40% { transform: translateX(6px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(4px); }
}

.answer-input {
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 0;
  border-radius: 12px;
  background: transparent;
  font: inherit;
  font-size: 1.1rem;
  color: var(--ink);
}

.answer-input:focus {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

.field-backspace {
  position: absolute;
  right: 2px;
  top: 2px;
  bottom: 2px;
  width: 40px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--ink-soft);
  font: inherit;
  font-size: 1rem;
  cursor: pointer;
}

.field-backspace:disabled {
  opacity: 0.4;
  cursor: default;
}

.check-button {
  flex: 0 0 auto;
  padding: 0 16px;
  font-weight: 600;
}

.check-button:disabled,
.key:disabled {
  opacity: 0.45;
  cursor: default;
}

.miss-hint {
  margin: 10px 0 0;
  font-size: 0.85rem;
  color: var(--error);
}

.keyboard-area {
  position: relative;
  margin-top: 18px;
}

.keyboard {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 8px;
}

.keyboard--locked {
  visibility: hidden;
}

.key {
  min-height: 48px;
  padding: 0;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 1.05rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 140ms ease, border-color 140ms ease;
}

.key:hover:not(:disabled) {
  border-color: var(--accent);
  background: var(--tint);
}

.reveal {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: var(--surface);
  box-shadow: var(--shadow-card);
  text-align: center;
}

.reveal-label {
  margin: 0;
  font-size: 0.78rem;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.reveal-word {
  font-size: 1.9rem;
  font-weight: 700;
  color: var(--accent);
}

.reveal-reading {
  margin: 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.reveal-meaning {
  margin: 0 0 8px;
  font-size: 0.9rem;
  color: var(--ink-soft);
}

.next-button {
  width: 100%;
  min-height: 48px;
  font-weight: 600;
}
</style>
