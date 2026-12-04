<script setup>
import { computed, inject, onBeforeUnmount, ref } from 'vue'
import { ChevronLeft, ChevronRight, Settings as SettingsIcon } from 'lucide-vue-next'
import { aspectName } from '../study/sample-data.js'
import { dragAxis, dragDirection, dragShift, paintRowOffset } from '../ui/drag.js'
import { prefersReducedMotion, slideRow } from '../ui/motion.js'
import {
  CARD_WINDOW,
  PAGING_GAP,
  slotKey,
  windowGap,
  windowOffset,
} from '../ui/window.js'
import { usePagingWindow } from '../ui/paging-window.js'
import TopBar from '../components/TopBar.vue'
import StickyFooter from '../components/StickyFooter.vue'
import CompletePanel from '../components/CompletePanel.vue'

const store = inject('store')
const session = store.session

const rowEl = ref(null)
let dragX = 0
const held = ref(false)
const sliding = ref(false)

const SETTLE_FALLBACK_MS = 600
let settleTimer = null
let rowAnimation = null
let pointer = null

const item = computed(() => session.items[session.index] ?? null)
const cardSettings = computed(() => session.settings.card)
const turning = computed(() => held.value || sliding.value)

const pagingSlotRow = usePagingWindow(session, CARD_WINDOW)
const slots = computed(() =>
  pagingSlotRow.value.map((at, slot) => {
    const entry = at !== null ? session.items[at] ?? null : null
    if (!entry) {
      return {
        key: slotKey(at, slot),
        at,
        current: at === session.index,
        offset: windowOffset(slot),
        gap: windowGap(slot),
        face: null,
        back: null,
      }
    }
    const faceTags = []
    if (cardSettings.value.showCategory) {
      faceTags.push({ kind: 'category', text: entry.category })
    }
    const backTags = [
      { kind: 'aspect', text: aspectName(entry.targetAspect) },
      { kind: 'category', text: entry.category },
      { kind: 'unit', text: `第${entry.unit}課` },
    ]
    if (entry.target.errorFlag) {
      backTags.push({ kind: 'error', text: '錯誤示範' })
    }
    return {
      key: slotKey(at, slot),
      at,
      current: at === session.index,
      offset: windowOffset(slot),
      gap: windowGap(slot),
      face: {
        tags: faceTags,
        term: entry.source.term,
        reading: entry.source.reading,
        prompt: `轉換為：${aspectName(entry.targetAspect)}`,
      },
      back: {
        tags: backTags,
        term: entry.target.term,
        reading: entry.target.reading,
        gloss: entry.target.meaning,
        errorFlag: entry.target.errorFlag,
      },
    }
  }),
)

const onLastCard = computed(() => session.index >= session.items.length - 1)
const onFirstCard = computed(() => session.index === 0)

function rowWidth() {
  return rowEl.value?.clientWidth ?? 0
}

function endSlide() {
  clearTimeout(settleTimer)
  settleTimer = null
  if (rowAnimation) {
    rowAnimation.cancel()
    rowAnimation = null
  }
  sliding.value = false
}

function startSlide(fromPx) {
  endSlide()
  sliding.value = true
  rowAnimation = slideRow(rowEl.value, fromPx, () => {
    rowAnimation = null
    sliding.value = false
    clearTimeout(settleTimer)
    settleTimer = null
  })
  settleTimer = setTimeout(endSlide, SETTLE_FALLBACK_MS)
}

function settleBack() {
  const from = dragX
  dragX = 0
  paintRowOffset(rowEl.value, 0)
  if (prefersReducedMotion() || from === 0) return
  startSlide(from)
}

let queuedMove = null
let queuedFrame = false

function moveCard(direction, releasedX = 0) {
  if (!direction || held.value) return

  if (prefersReducedMotion()) {
    endSlide()
    dragX = 0
    paintRowOffset(rowEl.value, 0)
    if (direction === 'next' && onLastCard.value) store.send('study.finish')
    else if (direction === 'next') store.send('card.next')
    else store.send('card.prev')
    return
  }

  if (sliding.value || queuedFrame) {
    endSlide()
    queuedMove = direction
    if (!queuedFrame) {
      queuedFrame = true
      requestAnimationFrame(() => {
        queuedFrame = false
        const next = queuedMove
        queuedMove = null
        if (next) moveCard(next)
      })
    }
    return
  }

  dragX = 0
  paintRowOffset(rowEl.value, 0)
  if (direction === 'next' && onLastCard.value) {
    store.send('study.finish')
    return
  }
  store.send(direction === 'next' ? 'card.next' : 'card.prev')
  const pitch = rowWidth() + PAGING_GAP
  startSlide(direction === 'next' ? pitch + releasedX : releasedX - pitch)
}

onBeforeUnmount(() => {
  queuedMove = null
  queuedFrame = false
  endSlide()
})

function onDown(event) {
  if (event.pointerType === 'mouse' && event.button !== 0) return
  if (held.value || sliding.value) return
  pointer = {
    x: event.clientX,
    y: event.clientY,
    axis: null,
    lastDx: 0,
    width: rowWidth(),
  }
  event.currentTarget.setPointerCapture?.(event.pointerId)
}

function onMove(event) {
  if (!pointer) return
  const dx = event.clientX - pointer.x
  const dy = event.clientY - pointer.y
  if (!pointer.axis) {
    const axis = dragAxis(dx, dy)
    if (!axis) return
    pointer.axis = axis
    if (axis === 'x') held.value = true
  }
  if (pointer.axis !== 'x') return
  pointer.lastDx = dx
  if (!prefersReducedMotion()) {
    dragX = dragShift(dx, {
      canPrev: !onFirstCard.value,
      canNext: true,
      width: pointer.width,
    })
    paintRowOffset(rowEl.value, dragX)
  }
}

function onUp() {
  if (!pointer) return
  const { axis, lastDx } = pointer
  pointer = null
  held.value = false
  if (axis === null) {
    store.send('card.flip')
    return
  }
  if (axis !== 'x') return
  const direction = dragDirection(lastDx, {
    canPrev: !onFirstCard.value,
    canNext: true,
  })
  if (direction) {
    moveCard(direction, dragX)
    return
  }
  settleBack()
}

function nextOrFinish() {
  moveCard('next')
}

function prevCard() {
  if (session.index === 0) return
  moveCard('prev')
}

function back() {
  store.send('nav.go', { screen: 'picker' })
}

function openSettings() {
  store.send('nav.go', { screen: 'settings' })
}
</script>

<template>
  <section class="cards">
    <TopBar
      :title="session.items.length ? `練習（${session.index + 1}/${session.items.length}）` : '練習'"
      @back="back"
    >
      <template #right>
        <button class="icon-button" type="button" aria-label="設定" @click="openSettings">
          <SettingsIcon :size="22" aria-hidden="true" />
        </button>
      </template>
    </TopBar>

    <div
      v-if="item && !session.finished"
      class="card-stage"
      :class="{ 'card-stage--moving': held || sliding }"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @pointerleave="onUp"
    >
      <div
        ref="rowEl"
        class="card-window"
        :class="{ 'card-window--paging': held || sliding }"
        style="transform: translateX(0px)"
      >
        <div
          v-for="entry in slots"
          :key="entry.key"
          class="card-slot"
          :class="{ 'card-slot--current': entry.current }"
          :aria-hidden="entry.current ? undefined : 'true'"
          :data-at="entry.at"
          :style="{ transform: `translateX(calc(${entry.offset}% + ${entry.gap}px))` }"
        >
          <div
            v-if="entry.face"
            class="card"
            :class="{
              'card--current': entry.current,
              'card--flipped': session.flipped && entry.current,
              'card--no-turn': turning,
            }"
          >
            <div class="card-inner">
              <div
                class="card-side card-face"
                :aria-hidden="entry.current && session.flipped ? 'true' : undefined"
              >
                <div v-if="entry.face.tags.length" class="tags">
                  <span v-for="tag in entry.face.tags" :key="tag.kind" class="tag">{{
                    tag.text
                  }}</span>
                </div>
                <div class="word">{{ entry.face.term }}</div>
                <p v-if="cardSettings.showReading && entry.face.reading" class="reading">
                  {{ entry.face.reading }}
                </p>
                <p class="prompt">{{ entry.face.prompt }}</p>
              </div>

              <div
                class="card-side card-back"
                :aria-hidden="entry.current && session.flipped ? undefined : 'true'"
              >
                <div v-if="entry.back.tags.length" class="tags">
                  <span
                    v-for="tag in entry.back.tags"
                    :key="tag.kind"
                    class="tag"
                    :class="{ 'tag--error': tag.kind === 'error' }"
                  >{{ tag.text }}</span>
                </div>
                <div class="word" :class="{ 'word--error': entry.back.errorFlag }">
                  {{ entry.back.term }}
                </div>
                <p v-if="entry.back.reading" class="reading">{{ entry.back.reading }}</p>
                <p class="gloss">{{ entry.back.gloss }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <CompletePanel v-if="session.finished" mode="card" :results="session.results" />

    <StickyFooter v-if="!session.finished">
      <button
        class="button ghost control"
        type="button"
        :disabled="session.index === 0"
        @click="prevCard"
      >
        <ChevronLeft :size="18" aria-hidden="true" />
        <span>上一張</span>
      </button>
      <button class="button ghost control" type="button" @click="nextOrFinish">
        <span>{{ onLastCard ? '完成' : '下一張' }}</span>
        <ChevronRight v-if="!onLastCard" :size="18" aria-hidden="true" />
      </button>
    </StickyFooter>
  </section>
</template>

<style scoped>
.cards {
  display: flex;
  flex-direction: column;
  min-height: calc(100dvh - 64px);
}

@media (max-width: 550px) {
  .cards {
    min-height: calc(100dvh - 20px);
  }
}

.card-stage {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 12px 0 6px;
  touch-action: pan-y;
  user-select: none;
  margin-left: calc(-1 * var(--page-gutter));
  margin-right: calc(-1 * var(--page-gutter));
}

.card-window {
  position: relative;
  width: calc(100% - 2 * var(--page-gutter));
  min-height: 340px;
  will-change: transform;
}

.card-slot {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.card-slot:not(.card-slot--current) {
  visibility: hidden;
}

.card-slot:not(.card-slot--current) .card {
  animation: none !important;
  transition: none !important;
}

.card-window--paging .card-slot:not(.card-slot--current) {
  visibility: visible;
}

.card-stage--moving {
  overflow-x: clip;
}

.card {
  position: relative;
  width: 100%;
  min-height: 340px;
  perspective: 1600px;
  will-change: transform;
  cursor: pointer;
}

.card-inner {
  position: relative;
  width: 100%;
  min-height: 340px;
  transform-style: preserve-3d;
  transition: transform 240ms var(--ease-turn);
}

.card--flipped .card-inner {
  transform: rotateY(180deg);
}

.card-side {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 28px 20px;
  border-radius: 24px;
  background: var(--surface);
  border: 1px solid var(--line);
  box-shadow: var(--shadow-card);
  text-align: center;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.card-back {
  transform: rotateY(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .card-inner {
    transition: none;
  }
  .card-window {
    will-change: auto;
  }
}

.card--no-turn .card-inner {
  transition: none;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.tag--error {
  color: var(--error);
  border-color: var(--tone-red-border);
}

.word {
  font-size: 2.3rem;
  font-weight: 700;
  line-height: 1.2;
}

.word--error {
  color: var(--error);
  text-decoration-line: line-through;
  text-decoration-style: double;
  text-decoration-color: var(--error);
}

.reading {
  margin: 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
}

.gloss {
  margin: 0;
  font-size: 1.05rem;
  color: var(--ink-soft);
}

.prompt {
  margin: 6px 0 0;
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  color: var(--ink-soft);
}

.control {
  flex: 1;
  min-height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
</style>
