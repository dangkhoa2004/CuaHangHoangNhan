<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import type { ProductItem } from '../types';

const props = defineProps<{ product: ProductItem }>();
const images = computed(() => [...new Set([props.product.image, ...(props.product.galleryImages || [])].filter(Boolean))]);
const currentIndex = ref(0);
const open = ref(false);
const trigger = ref<HTMLButtonElement | null>(null);
const closeButton = ref<HTMLButtonElement | null>(null);
let previousOverflow = '';
let touchStartX: number | null = null;

function largeImage(url: string) {
  if (!url.startsWith('https://images.unsplash.com/')) return url;
  const fullSize = new URL(url);
  fullSize.searchParams.set('w', '1800');
  fullSize.searchParams.set('q', '90');
  return fullSize.toString();
}

function show(index: number) {
  currentIndex.value = index;
  open.value = true;
}

function close() {
  open.value = false;
  nextTick(() => trigger.value?.focus());
}

function move(direction: number) {
  currentIndex.value = (currentIndex.value + direction + images.value.length) % images.value.length;
}

function handleKeydown(event: KeyboardEvent) {
  if (!open.value) return;
  if (event.key === 'Escape') { event.preventDefault(); close(); }
  if (images.value.length > 1 && event.key === 'ArrowLeft') { event.preventDefault(); move(-1); }
  if (images.value.length > 1 && event.key === 'ArrowRight') { event.preventDefault(); move(1); }
  if (event.key === 'Tab') {
    const dialog = document.querySelector<HTMLElement>('.product-lightbox');
    const buttons = Array.from(dialog?.querySelectorAll<HTMLButtonElement>('button') || []);
    if (!buttons.length) return;
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
}

function onTouchStart(event: TouchEvent) { touchStartX = event.changedTouches[0]?.clientX ?? null; }
function onTouchEnd(event: TouchEvent) {
  const endX = event.changedTouches[0]?.clientX;
  if (touchStartX !== null && endX !== undefined && images.value.length > 1 && Math.abs(endX - touchStartX) > 45) move(endX < touchStartX ? 1 : -1);
  touchStartX = null;
}

watch(open, async (isOpen) => {
  if (typeof document === 'undefined') return;
  if (isOpen) {
    previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeydown);
    await nextTick();
    closeButton.value?.focus();
  } else {
    document.body.style.overflow = previousOverflow;
    window.removeEventListener('keydown', handleKeydown);
  }
});

onBeforeUnmount(() => {
  if (typeof document === 'undefined') return;
  if (open.value) document.body.style.overflow = previousOverflow;
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
  <div class="product-gallery">
    <figure class="detail-media">
      <button ref="trigger" type="button" class="detail-image-trigger" :aria-label="`Xem ảnh lớn của ${product.name}`" @click="show(currentIndex)">
        <img class="detail-image" :src="images[currentIndex]" :alt="`Phối cảnh tham khảo mẫu gạch ${product.name}`" />
        <span class="detail-zoom-hint"><font-awesome-icon icon="magnifying-glass-plus" aria-hidden="true" /> XEM ẢNH LỚN</span>
      </button>
      <figcaption><span>{{ product.sku }} <i></i> {{ product.categoryLabel }}</span><span>{{ images.length > 1 ? `${currentIndex + 1} / ${images.length}` : 'PHỐI CẢNH THAM KHẢO' }}</span></figcaption>
    </figure>
    <div v-if="images.length > 1" class="product-gallery-thumbs" aria-label="Chọn ảnh sản phẩm">
      <button v-for="(image, index) in images" :key="image" type="button" :class="{ active: currentIndex === index }" :aria-label="`Xem ảnh ${index + 1} của ${product.name}`" :aria-pressed="currentIndex === index" @click="currentIndex = index"><img :src="image" :alt="`Ảnh ${index + 1} của ${product.name}`" loading="lazy" /></button>
    </div>

    <Teleport to="body">
      <Transition name="product-lightbox">
        <div v-if="open" class="product-lightbox" role="dialog" aria-modal="true" :aria-label="`Ảnh sản phẩm ${product.name}`" @click.self="close">
          <div class="product-lightbox-top"><span>{{ product.name }} <small>{{ product.sku }}</small></span><button ref="closeButton" type="button" aria-label="Đóng ảnh lớn" @click="close"><font-awesome-icon icon="xmark" aria-hidden="true" /></button></div>
          <div class="product-lightbox-view" @click.self="close" @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd">
            <button v-if="images.length > 1" type="button" class="product-lightbox-arrow previous" aria-label="Ảnh trước" @click="move(-1)"><font-awesome-icon icon="chevron-left" aria-hidden="true" /></button>
            <Transition name="product-gallery-image" mode="out-in"><img :key="images[currentIndex]" :src="largeImage(images[currentIndex])" :alt="`Ảnh ${currentIndex + 1} của ${product.name}`" /></Transition>
            <button v-if="images.length > 1" type="button" class="product-lightbox-arrow next" aria-label="Ảnh tiếp theo" @click="move(1)"><font-awesome-icon icon="chevron-right" aria-hidden="true" /></button>
          </div>
          <div class="product-lightbox-bottom"><span>PHỐI CẢNH THAM KHẢO</span><span v-if="images.length > 1">{{ String(currentIndex + 1).padStart(2, '0') }} / {{ String(images.length).padStart(2, '0') }}</span><span v-else>ESC ĐỂ ĐÓNG</span></div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
