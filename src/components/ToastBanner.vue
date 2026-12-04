<script setup>
defineProps({
  message: { type: String, default: '' },
})
</script>

<template>
  <transition name="toast">
    <div v-if="message" class="toast" role="status">{{ message }}</div>
  </transition>
</template>

<style scoped>
.toast {
  position: fixed;
  top: 18px;
  left: 50%;
  transform: translateX(-50%);
  padding: 10px 20px;
  border-radius: 999px;
  background: var(--tooltip);
  color: var(--tooltip-ink);
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  box-shadow: var(--shadow-pop);
  z-index: 30;
  white-space: nowrap;
}

.toast-enter-active,
.toast-leave-active {
  transition: transform 220ms ease, opacity 220ms ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translate(-50%, -64px);
}
</style>
