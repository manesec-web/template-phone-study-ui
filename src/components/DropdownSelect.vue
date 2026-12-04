<script setup>
import { computed, ref, watch } from 'vue'
import { ChevronDown } from 'lucide-vue-next'
import ScrollThumb from './ScrollThumb.vue'
import { useElementThumb } from '../ui/element-thumb.js'

const props = defineProps({
  options: { type: Array, required: true },
  modelValue: { type: String, required: true },
  open: { type: Boolean, default: undefined },
  dividerMode: { type: String, default: 'border' },
  maxWidth: { type: String, default: '100%' },
})

const emit = defineEmits(['update:modelValue', 'update:open'])

const internalOpen = ref(false)
const isOpen = computed(() => (props.open !== undefined ? props.open : internalOpen.value))
const selectedLabel = computed(
  () => props.options.find((opt) => opt.id === props.modelValue)?.name ?? props.modelValue,
)

const listRef = ref(null)
const listThumb = useElementThumb()
watch(listRef, (el) => listThumb.attach(el), { flush: 'post' })

function toggleOpen() {
  const next = !isOpen.value
  internalOpen.value = next
  emit('update:open', next)
}

function select(id) {
  emit('update:modelValue', id)
  internalOpen.value = false
  emit('update:open', false)
}
</script>

<template>
  <div class="dropdown-wrap">
    <button
      class="form-select"
      type="button"
      :style="{ maxWidth }"
      :aria-expanded="isOpen"
      @click="toggleOpen"
    >
      <span class="form-select-text">{{ selectedLabel }}</span>
      <ChevronDown
        :size="16"
        class="chevron"
        :class="{ 'chevron--up': isOpen }"
        aria-hidden="true"
      />
    </button>

    <div v-if="isOpen" class="form-list-frame">
      <div ref="listRef" class="form-list">
        <template v-for="(opt, index) in options" :key="opt.id">
          <button
            class="form-option"
            :class="{
              'form-option--on': modelValue === opt.id,
              'form-option--bordered': dividerMode === 'border',
            }"
            type="button"
            @click="select(opt.id)"
          >
            {{ opt.name }}
          </button>
          <span
            v-if="dividerMode === 'hrule' && index < options.length - 1"
            class="hrule"
            aria-hidden="true"
          ></span>
        </template>
      </div>
      <ScrollThumb
        :visible="listThumb.visible.value"
        :dragging="listThumb.dragging.value"
        :length="listThumb.length.value"
        :offset="listThumb.offset.value"
        @drag-start="listThumb.dragStart"
        @drag-move="listThumb.dragMove"
        @drag-end="listThumb.dragEnd"
      />
    </div>
  </div>
</template>

<style scoped>
.dropdown-wrap {
  width: 100%;
}

.form-select {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  width: 100%;
  min-height: 36px;
  padding: 0 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  color: var(--ink);
  font: inherit;
  font-size: 0.92rem;
  cursor: pointer;
}

.form-select-text {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chevron {
  flex: 0 0 auto;
  transition: transform 0.18s ease;
}

.chevron--up {
  transform: rotate(180deg);
}

.form-list-frame {
  position: relative;
  margin-top: 8px;
}

.form-list {
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  max-height: 280px;
  overflow-y: auto;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
}

.form-list::-webkit-scrollbar {
  display: none;
}

.form-option {
  display: block;
  width: 100%;
  min-height: 40px;
  padding: 0 14px;
  border: 0;
  background: transparent;
  color: var(--ink);
  font: inherit;
  font-size: 0.85rem;
  text-align: left;
  cursor: pointer;
  background-clip: padding-box;
}

.form-option--bordered {
  border-bottom: 1px solid var(--line);
}

.form-option--bordered:last-child {
  border-bottom: 0;
}

.form-option:hover {
  background-color: var(--surface-strong);
}

.form-option:active {
  transform: none;
  background-color: var(--surface-strong);
}

.form-option--on {
  color: var(--accent);
  font-weight: 600;
}
</style>
