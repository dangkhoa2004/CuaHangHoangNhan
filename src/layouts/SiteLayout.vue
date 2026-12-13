<script setup lang="ts">
import SiteHeader from '../components/SiteHeader.vue';
import SiteFooter from '../components/SiteFooter.vue';
import FloatingContact from '../components/FloatingContact.vue';
import ScrollMotion from '../components/ScrollMotion.vue';
import CompareTray from '../components/CompareTray.vue';
import { onMounted } from 'vue';
import { hydrateCompare, useCompare } from '../lib/compare';
const { count: compareCount } = useCompare();
onMounted(hydrateCompare);
</script>

<template>
  <div class="min-h-screen bg-white text-ink antialiased" :class="{ 'has-compare': compareCount > 0 }">
    <SiteHeader />
    <RouterView v-slot="{ Component, route }">
      <Transition name="page-fade" mode="out-in" appear>
        <component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
    <SiteFooter />
    <FloatingContact />
    <CompareTray />
    <ScrollMotion />
  </div>
</template>
