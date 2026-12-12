<script setup lang="ts">
import SiteHeader from '../components/SiteHeader.vue';
import SiteFooter from '../components/SiteFooter.vue';
import FloatingContact from '../components/FloatingContact.vue';
import ScrollMotion from '../components/ScrollMotion.vue';
</script>

<template>
  <div class="min-h-screen bg-white text-ink antialiased">
    <SiteHeader />
    <RouterView v-slot="{ Component, route }">
      <Transition name="page-fade" mode="out-in" appear>
        <component :is="Component" :key="route.fullPath" />
      </Transition>
    </RouterView>
    <SiteFooter />
    <FloatingContact />
    <ScrollMotion />
  </div>
</template>
