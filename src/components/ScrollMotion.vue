<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';

let intersection: IntersectionObserver | undefined;
let mutation: MutationObserver | undefined;
const selector = '#app main > section:not(.hero), #app main > .brand-divider, #app .footer';

function observe(root: ParentNode = document) {
  if (!intersection || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    if (element.dataset.scrollObserved) return;
    element.dataset.scrollObserved = 'true';
    element.classList.add('scroll-reveal');
    intersection?.observe(element);
  });
}

onMounted(() => {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  intersection = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      intersection?.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
  observe();
  mutation = new MutationObserver(() => observe());
  mutation.observe(document.querySelector('#app')!, { childList: true, subtree: true });
});

onUnmounted(() => { intersection?.disconnect(); mutation?.disconnect(); });
</script>

<template><span class="scroll-motion-anchor" aria-hidden="true" /></template>
