<script setup lang="ts">defineProps<{ eyebrow?: string; title: string; description?: string; dark?: boolean; split?: boolean }>();</script>
<template><div class="section-heading" :class="{ 'dark-heading': dark, 'split-heading': split }"><div><p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p><h2>{{ title }}</h2><p v-if="description">{{ description }}</p></div><slot /></div></template>
