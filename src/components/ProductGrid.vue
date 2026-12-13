<script setup lang="ts">
import type { ProductItem } from '../types';
import { useCompare, MAX_COMPARE_PRODUCTS } from '../lib/compare';
withDefaults(defineProps<{ products: ProductItem[]; compact?: boolean }>(), { compact: false });
const { count, isSelected, toggle } = useCompare();
</script>

<template>
  <div class="product-grid" :class="{ 'product-grid-compact': compact }">
    <article v-for="product in products" :key="product.slug" class="product-card">
      <RouterLink :to="`/san-pham/${product.slug}`" :aria-label="`Xem chi tiết ${product.name}`"><div class="product-photo"><img :src="product.image" :alt="product.name" loading="lazy"/><span class="product-chip">{{ product.patternType || 'BỘ SƯU TẬP 2026' }}</span><span class="product-arrow"><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></span></div><div class="product-info"><h3>{{ product.name }}</h3><p>{{ product.sku }} <i>·</i> {{ product.sizeLabel }}</p></div></RouterLink>
      <button type="button" class="product-compare-button" :class="{ selected: isSelected(product.slug) }" :aria-pressed="isSelected(product.slug)" :disabled="count >= MAX_COMPARE_PRODUCTS && !isSelected(product.slug)" :title="count >= MAX_COMPARE_PRODUCTS && !isSelected(product.slug) ? 'Tối đa 4 sản phẩm' : undefined" @click="toggle(product.slug)"><font-awesome-icon :icon="isSelected(product.slug) ? 'check' : 'scale-balanced'" aria-hidden="true" /> {{ isSelected(product.slug) ? 'ĐÃ CHỌN SO SÁNH' : 'THÊM VÀO SO SÁNH' }}</button>
    </article>
  </div>
</template>
