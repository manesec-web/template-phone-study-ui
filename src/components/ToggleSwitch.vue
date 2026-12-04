<script setup>
defineProps({
  modelValue: { type: Boolean, required: true },
  label: { type: String, default: '' },
})

const emit = defineEmits(['update:modelValue'])
</script>

<template>
  <button
    class="switch"
    :class="{ 'switch--on': modelValue }"
    type="button"
    role="switch"
    :aria-checked="modelValue"
    :aria-label="label || undefined"
    @click="emit('update:modelValue', !modelValue)"
  >
    <span class="switch-knob"></span>
  </button>
</template>

<style scoped>
.switch {
  position: relative;
  flex: 0 0 auto;
  width: 52px;
  height: 32px;
  border-radius: 999px;
  border: 1px solid var(--line);
  background: var(--tint-strong);
  cursor: pointer;
  transition: background 180ms ease;
  padding: 0;
}

.switch--on {
  background: var(--accent);
  border-color: var(--accent);
}

.switch-knob {
  position: absolute;
  top: 4px;
  left: 4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--knob);
  transition: transform 180ms ease;
  box-shadow: var(--shadow-knob);
}

.switch--on .switch-knob {
  transform: translateX(20px);
}
</style>
