<script setup>
import { computed, inject, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { ChevronLeft, ChevronRight, List, Settings as SettingsIcon } from 'lucide-vue-next'
import { orderedAspectsForReader, sentenceParts } from '../study/items.js'
import { swipeEnabled } from '../ui/swipe.js'
import { dragAxis, dragDirection, dragShift, paintRowOffset } from '../ui/drag.js'
import { prefersReducedMotion, slideRow } from '../ui/motion.js'
import {
  PAGING_GAP,
  READER_WINDOW,
  slotKey,
  windowGap,
  windowOffset,
} from '../ui/window.js'
import { usePagingWindow } from '../ui/paging-window.js'
import TopBar from '../components/TopBar.vue'
import StickyFooter from '../components/StickyFooter.vue'
import CopyLink from '../components/CopyLink.vue'

const store = inject('store')
const session = store.session
let pointer = null

const rowEl = ref(null)
let dragX = 0
const held = ref(false)
const sliding = ref(false)

const SETTLE_FALLBACK_MS = 600
let settleTimer = null
let rowAnimation = null

const item = computed(() => session.items[session.index] ?? null)
const readerSettings = computed(() => session.settings.reader)
const canPrev = computed(() => session.index > 0)
const canNext = computed(() => session.index < session.items.length - 1)
const paging = computed(() => held.value || sliding.value)

const pagingSlotRow = usePagingWindow(session, READER_WINDOW)
const slots = computed(() =>
  pagingSlotRow.value.map((at, slot) => {
    const entry = at !== null ? session.items[at] ?? null : null
    return {
      key: slotKey(at, slot),
      at,
      slot,
      current: at === session.index,
      offset: windowOffset(slot),
      gap: windowGap(slot),
      item: entry,
      aspects: entry ? orderedAspectsForReader(entry, readerSettings.value) : [],
    }
  }),
)

watch(
  () => [session.index, readerSettings.value.defaultAspect],
  () => window.scrollTo({ top: 0, behavior: 'auto' }),
)

onMounted(() => window.scrollTo({ top: 0, behavior: 'auto' }))

function canGo(direction) {
  return direction === 'next' ? canNext.value : canPrev.value
}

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

function sendMove(direction) {
  window.scrollTo({ top: 0, behavior: 'auto' })
  store.send(direction === 'next' ? 'reader.next' : 'reader.prev')
}

function go(direction, releasedX = 0) {
  if (!direction || !canGo(direction) || paging.value) return
  dragX = 0
  paintRowOffset(rowEl.value, 0)
  if (prefersReducedMotion()) {
    sendMove(direction)
    return
  }
  sendMove(direction)
  const pitch = rowWidth() + PAGING_GAP
  const from = direction === 'next' ? pitch + releasedX : releasedX - pitch
  startSlide(from)
}

function settleBack() {
  const from = dragX
  dragX = 0
  paintRowOffset(rowEl.value, 0)
  if (prefersReducedMotion() || from === 0) return
  startSlide(from)
}

onBeforeUnmount(() => {
  endSlide()
})

function onDown(event) {
  if (event.pointerType === 'mouse' && event.button !== 0) return
  if (paging.value) return
  pointer = {
    x: event.clientX,
    y: event.clientY,
    axis: null,
    lastDx: 0,
    width: rowWidth(),
  }
  if (swipeEnabled(window.innerWidth)) {
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }
}

function onMove(event) {
  if (!pointer) return
  const dx = event.clientX - pointer.x
  const dy = event.clientY - pointer.y
  if (!pointer.axis) {
    const axis = dragAxis(dx, dy)
    if (!axis) return
    pointer.axis = axis
    if (axis === 'x' && swipeEnabled(window.innerWidth)) held.value = true
  }
  if (!swipeEnabled(window.innerWidth)) return
  if (pointer.axis !== 'x') return
  pointer.lastDx = dx
  if (!prefersReducedMotion()) {
    dragX = dragShift(dx, {
      canPrev: canPrev.value,
      canNext: canNext.value,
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
  if (!swipeEnabled(window.innerWidth) || axis !== 'x') return
  const direction = dragDirection(lastDx, {
    canPrev: canPrev.value,
    canNext: canNext.value,
  })
  if (direction) {
    go(direction, dragX)
    return
  }
  settleBack()
}

function onLeave() {
  pointer = null
  held.value = false
}

function back() {
  store.send('nav.go', { screen: 'picker' })
}

function openSettings() {
  store.send('nav.go', { screen: 'settings' })
}

function openToc() {
  store.send('nav.go', { screen: 'toc' })
}
</script>

<template>
  <section class="reader">
    <TopBar title="閱讀器" align="left" @back="back">
      <template #right>
        <button class="icon-button" type="button" aria-label="項目目錄" @click="openToc">
          <List :size="22" aria-hidden="true" />
        </button>
        <button class="icon-button" type="button" aria-label="設定" @click="openSettings">
          <SettingsIcon :size="22" aria-hidden="true" />
        </button>
      </template>
    </TopBar>

    <div
      v-if="item"
      class="reader-body"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
      @pointerleave="onLeave"
    >
      <div
        ref="rowEl"
        class="reader-window"
        :class="{ 'reader-window--paging': paging }"
        style="transform: translateX(0px)"
      >
        <article
          v-for="entry in slots"
          :key="entry.key"
          class="reader-page"
          :class="{ 'reader-page--current': entry.current }"
          :aria-hidden="entry.current ? undefined : 'true'"
          :data-at="entry.at"
          :style="{ transform: `translateX(calc(${entry.offset}% + ${entry.gap}px))` }"
        >
          <template v-if="entry.aspects.length">
            <section
              v-for="aspect in entry.aspects"
              :key="aspect.id"
              class="aspect-block"
              :class="{ 'aspect-block--default': aspect.isDefault }"
            >
              <div class="aspect-head">
                <h2 class="aspect-name">{{ aspect.name }}</h2>
                <CopyLink v-if="aspect.isDefault" :item-id="entry.item.id" />
              </div>

              <div class="term-wrap">
                <p
                  class="term"
                  :class="{ 'term--error': aspect.data.errorFlag }"
                >
                  {{ aspect.data.term }}
                </p>
                <p v-if="readerSettings.showReading && aspect.data.reading" class="reading">
                  {{ aspect.data.reading }}
                </p>
              </div>

              <p class="gloss">{{ aspect.data.meaning }}</p>

              <div v-if="aspect.isDefault" class="tags">
                <span class="tag">{{ entry.item.category }}</span>
                <span class="tag">第{{ entry.item.unit }}課</span>
                <span v-if="aspect.data.errorFlag" class="tag tag--error">錯誤示範</span>
              </div>
              <div v-else-if="aspect.data.errorFlag" class="tags">
                <span class="tag tag--error">錯誤示範</span>
              </div>

              <p v-if="aspect.data.note" class="note-line">{{ aspect.data.note }}</p>

              <div v-if="aspect.data.sentences?.length" class="block">
                <h3 class="block-title">例句</h3>
                <div
                  v-for="(sentence, sIdx) in aspect.data.sentences"
                  :key="sIdx"
                  class="sentence"
                >
                  <p class="sentence-text">
                    <span
                      v-for="(part, pIdx) in sentenceParts(sentence.text, sentence.hit)"
                      :key="pIdx"
                      :class="{ 'sentence-hit': part.hit }"
                    >{{ part.text }}</span>
                  </p>
                  <p class="sentence-zh">{{ sentence.translation }}</p>
                </div>
              </div>
            </section>
          </template>
        </article>
      </div>
    </div>

    <StickyFooter>
      <button
        class="button ghost controls-button"
        type="button"
        :disabled="!canPrev"
        @click="go('prev')"
      >
        <ChevronLeft :size="18" aria-hidden="true" />
        <span>上一個</span>
      </button>
      <button
        class="button ghost controls-button"
        type="button"
        :disabled="!canNext"
        @click="go('next')"
      >
        <span>下一個</span>
        <ChevronRight :size="18" aria-hidden="true" />
      </button>
    </StickyFooter>
  </section>
</template>

<style scoped>
.reader {
  display: flex;
  flex-direction: column;
  min-height: calc(100dvh - 64px);
}

.reader-body {
  flex: 1;
  overflow: hidden;
  touch-action: pan-y;
  padding: 4px 0 8px;
  margin-left: calc(-1 * var(--page-gutter));
  margin-right: calc(-1 * var(--page-gutter));
}

.reader-window {
  position: relative;
  width: calc(100% - 2 * var(--page-gutter));
  margin: 0 auto;
  min-height: 100%;
  will-change: transform;
}

@media (max-width: 550px) {
  .reader {
    min-height: calc(100dvh - 20px);
  }
  .reader-body {
    user-select: none;
    -webkit-user-select: none;
  }
}

.reader-page {
  will-change: transform;
}

.reader-page:not(.reader-page--current) {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  pointer-events: none;
  visibility: hidden;
}

.reader-page--current {
  position: relative;
  pointer-events: auto;
  visibility: visible;
}

.reader-window--paging .reader-page:not(.reader-page--current) {
  visibility: visible;
  pointer-events: auto;
}

@media (prefers-reduced-motion: reduce) {
  .reader-window {
    will-change: auto;
  }
}

.aspect-block {
  padding: 16px 0 12px;
  border-top: 1px solid var(--line);
}

.aspect-block:first-of-type {
  border-top: 0;
  padding-top: 4px;
}

.aspect-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  margin: 0 0 6px;
}

.aspect-name {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  color: var(--ink-soft);
}

.term-wrap {
  text-align: center;
  margin: 6px 0 4px;
}

.term {
  margin: 0;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.25;
}

.term--error {
  color: var(--error);
  text-decoration-line: line-through;
  text-decoration-style: double;
  text-decoration-color: var(--error);
}

.reading {
  margin: 4px 0 0;
  font-size: 0.85rem;
  color: var(--ink-soft);
  letter-spacing: 0.04em;
}

.gloss {
  margin: 8px 0 10px;
  font-size: 1rem;
  color: var(--ink-soft);
  text-align: center;
}

.tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: center;
}

.tag--error {
  color: var(--error);
  border-color: var(--tone-red-border);
}

.note-line {
  margin: 12px 0 0;
  font-size: 0.92rem;
  line-height: 1.65;
  color: var(--note);
}

.block {
  margin-top: 14px;
}

.block-title {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--ink-soft);
  letter-spacing: 0.14em;
  margin: 0 0 8px;
}

.sentence {
  margin-bottom: 10px;
}

.sentence-text {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.65;
}

.sentence-hit {
  color: var(--highlight);
  font-weight: 600;
}

.sentence-zh {
  margin: 2px 0 0;
  font-size: 0.84rem;
  color: var(--ink-soft);
}

.controls-button {
  flex: 1;
  min-height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
</style>
