<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue';

type Option = { value: string; label: string };
const props = defineProps<{ modelValue: string; options: Option[]; label: string }>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
const root = ref<HTMLElement | null>(null);
const open = ref(false);
const active = ref(0);
const selectedLabel = computed(() => props.options.find((option) => option.value === props.modelValue)?.label || props.options[0]?.label || '');

function close() { open.value = false; }
function choose(option: Option) { emit('update:modelValue', option.value); close(); }
function toggle() {
  open.value = !open.value;
  if (open.value) active.value = Math.max(0, props.options.findIndex((option) => option.value === props.modelValue));
}
function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') { close(); return; }
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    if (!open.value) { toggle(); return; }
    active.value = (active.value + (event.key === 'ArrowDown' ? 1 : -1) + props.options.length) % props.options.length;
  }
  if (event.key === 'Enter' && open.value) { event.preventDefault(); choose(props.options[active.value]); }
}
function onPointerDown(event: PointerEvent) {
  if (root.value && !root.value.contains(event.target as Node)) close();
}
onMounted(() => document.addEventListener('pointerdown', onPointerDown));
onUnmounted(() => document.removeEventListener('pointerdown', onPointerDown));
</script>

<template>
  <div ref="root" class="filter-select" @keydown="onKeydown">
    <button type="button" class="filter-select-trigger" :aria-label="label" :aria-expanded="open" aria-haspopup="listbox" @click="toggle">
      <span>{{ selectedLabel }}</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="m1 1 5 5 5-5" /></svg>
    </button>
    <div v-if="open" class="filter-select-options" role="listbox" :aria-label="label">
      <button v-for="(option, index) in options" :key="option.value" type="button" role="option" class="filter-select-option" :class="{ selected: option.value === modelValue, active: index === active }" :aria-selected="option.value === modelValue" @pointerenter="active = index" @click="choose(option)">{{ option.label }}</button>
    </div>
  </div>
</template>
