<script setup>
import { computed, inject, ref } from 'vue'
import { ASPECTS } from '../study/sample-data.js'
import {
  EMPTY_UNIT_HINT,
  LOCKED_TARGET_HINT,
  canStart,
  nextSelectAllTargets,
  selectAllTargetsLabel,
  selectAllUnitsLabel,
  startHint,
  targetChips,
  toggleTarget,
} from '../study/settings.js'
import { tooltipShift } from '../ui/tooltip.js'
import TopBar from '../components/TopBar.vue'
import DropdownSelect from '../components/DropdownSelect.vue'
import StickyFooter from '../components/StickyFooter.vue'

const store = inject('store')
const session = store.session
const formsOpen = ref(false)
const lockedTipShift = ref(0)

const settings = computed(() => session.settings[session.mode])
const needsTargets = computed(() => session.mode !== 'reader')
const startEnabled = computed(() => canStart(session.settings, session.mode))
const selectAllUnitText = computed(() => selectAllUnitsLabel(session.units, settings.value.units))
const selectAllTargetText = computed(() =>
  selectAllTargetsLabel(settings.value.to, settings.value.from),
)
const startHintText = computed(() => startHint(session.settings, session.mode))
const targetItems = computed(() => targetChips(settings.value.from, settings.value.to))

function toggleUnit(entry) {
  store.send('picker.toggleUnit', { unit: entry.unit })
}

function selectFrom(aspectId) {
  store.send('settings.patch', { patch: { [session.mode]: { from: aspectId } } })
}

function selectTarget(aspectId) {
  const to = toggleTarget(settings.value.to, aspectId, settings.value.from)
  store.send('settings.patch', { patch: { [session.mode]: { to } } })
}

function selectAllTargets() {
  store.send('settings.patch', {
    patch: { [session.mode]: { to: nextSelectAllTargets(settings.value.to, settings.value.from) } },
  })
}

function showLockedTip(event) {
  const tip = event.currentTarget.querySelector('.chip-tip')
  const chip = event.currentTarget.getBoundingClientRect()
  if (!tip || typeof window === 'undefined') {
    lockedTipShift.value = 0
    return
  }
  lockedTipShift.value = tooltipShift({
    anchorCenterX: chip.left + chip.width / 2,
    width: tip.offsetWidth,
    viewportWidth: window.innerWidth,
  })
}

function start() {
  store.send('study.start')
}

function back() {
  store.send('nav.go', { screen: 'home' })
}
</script>

<template>
  <section class="picker">
    <TopBar title="課程選擇" align="left" @back="back" />

    <div class="section-head">
      <span class="section-label">單元</span>
      <button class="text-button" type="button" @click="store.send('picker.selectAllUnits')">
        {{ selectAllUnitText }}
      </button>
    </div>

    <div class="chip-grid">
      <span v-for="entry in session.units" :key="entry.unit" class="chip-wrap">
        <button
          class="chip chip--unit"
          :class="{
            'chip--on': settings.units.includes(entry.unit),
            'chip--empty': !entry.hasItems,
          }"
          :disabled="!entry.hasItems"
          type="button"
          :aria-pressed="settings.units.includes(entry.unit)"
          :aria-describedby="entry.hasItems ? undefined : `hint-unit-${entry.unit}`"
          @click="toggleUnit(entry)"
        >
          第{{ entry.unit }}課
        </button>
        <span
          v-if="!entry.hasItems"
          :id="`hint-unit-${entry.unit}`"
          class="chip-tip"
          aria-hidden="true"
        >
          {{ EMPTY_UNIT_HINT }}
        </span>
      </span>
    </div>

    <div v-if="needsTargets" class="field">
      <span class="field-label">來源</span>
      <div class="field-body">
        <DropdownSelect
          v-model:open="formsOpen"
          :model-value="settings.from"
          :options="ASPECTS"
          divider-mode="border"
          @update:model-value="selectFrom"
        />
      </div>
    </div>

    <div v-if="needsTargets" class="targets">
      <div class="targets-head">
        <span class="field-label">目標</span>
        <button class="text-button" type="button" @click="selectAllTargets">
          {{ selectAllTargetText }}
        </button>
      </div>
      <div class="aspect-chips">
        <span
          v-for="aspect in targetItems"
          :key="aspect.id"
          class="chip-wrap"
          @mouseenter="showLockedTip"
        >
          <button
            class="chip chip--aspect"
            :class="{ 'chip--on': aspect.on, 'chip--locked': aspect.locked }"
            type="button"
            :disabled="aspect.locked"
            :aria-pressed="aspect.on"
            :aria-describedby="aspect.locked ? `hint-target-${aspect.id}` : undefined"
            @click="selectTarget(aspect.id)"
          >
            {{ aspect.name }}
          </button>
          <span
            v-if="aspect.locked"
            :id="`hint-target-${aspect.id}`"
            class="chip-tip chip-tip--wide"
            :style="{ transform: `translateX(calc(-50% + ${lockedTipShift}px))` }"
          >
            {{ LOCKED_TARGET_HINT }}
          </span>
        </span>
      </div>
    </div>

    <StickyFooter bottom-gap="primary">
      <button
        class="button primary picker-start"
        :class="{ 'picker-start--invalid': !startEnabled }"
        type="button"
        :disabled="!startEnabled"
        @click="start"
      >
        {{ startHintText || '開始' }}
      </button>
    </StickyFooter>
  </section>
</template>

<style scoped>
.picker {
  display: flex;
  flex-direction: column;
  min-height: calc(100dvh - 64px);
  padding: 0;
}

.section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin: 20px 0 10px;
}

.section-label,
.field-label {
  font-size: 0.8rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--muted);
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

.chip-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(64px, 1fr));
  gap: 8px;
}

.chip-wrap {
  position: relative;
  display: block;
}

.chip--unit {
  width: 100%;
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
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.14s ease;
}

.chip-wrap:hover .chip-tip,
.chip-wrap:focus-within .chip-tip {
  opacity: 1;
}

.chip {
  min-height: 36px;
  padding: 0 6px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 0.85rem;
  line-height: 1.25;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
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

.chip--empty:disabled,
.chip--locked:disabled {
  color: var(--muted);
  background: transparent;
  border-color: var(--line);
  font-weight: 400;
  opacity: 0.45;
  cursor: default;
  pointer-events: none;
}

.field {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-top: 24px;
}

.field > .field-label {
  flex: 0 0 34px;
  line-height: 36px;
}

.field-body {
  flex: 1;
  min-width: 0;
}

.targets {
  margin-top: 26px;
}

.targets-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 0 0 10px;
}

.aspect-chips {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(96px, 1fr));
  gap: 8px;
}

.chip--aspect {
  width: 100%;
  font-size: 0.8rem;
}

.chip-tip--wide {
  width: max-content;
  max-width: 320px;
  white-space: normal;
  line-height: 1.35;
}

.picker-start {
  width: 100%;
  min-height: 50px;
  font-size: 17px;
  font-weight: 600;
}

.picker-start.picker-start--invalid:disabled {
  color: var(--error);
  background: transparent;
  border-color: var(--error);
  box-shadow: none;
  opacity: 1;
  cursor: default;
}

@media (max-width: 550px) {
  .picker {
    min-height: calc(100dvh - 20px);
  }
}
</style>
