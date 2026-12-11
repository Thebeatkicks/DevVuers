<script setup lang="ts">
withDefaults(
  defineProps<{
    type?: "button" | "submit" | "reset";
    disabled?: boolean;
  }>(),
  {
    type: "button",
    disabled: false,
  },
);
</script>

<template>
  <button class="basebtn" :type="type" :disabled="disabled">
    <slot />
  </button>
</template>

<style scoped>
.basebtn {
  background: #2f6fed;
  color: #ffffff;
  border: 0;
  border-radius: 4px;
  padding: 8px 16px;
  cursor: pointer;
}

.basebtn:hover:not(:disabled) {
  background: #1f5bd4;
}

.basebtn:focus-visible {
  outline: 2px solid #1f5bd4;
  outline-offset: 2px;
}

.basebtn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
