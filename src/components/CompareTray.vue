<script setup lang="ts">
import { useCompare, MAX_COMPARE_PRODUCTS } from '../lib/compare';
const { selectedProducts, count, toggle, clear } = useCompare();
</script>

<template>
  <Transition name="compare-tray">
    <aside v-if="count" class="compare-tray" aria-label="Sản phẩm đang so sánh">
      <div class="compare-tray-title"><font-awesome-icon class="ui-icon" icon="scale-balanced" aria-hidden="true" /><span>SO SÁNH SẢN PHẨM <b>{{ count }}/{{ MAX_COMPARE_PRODUCTS }}</b></span></div>
      <div class="compare-tray-items">
        <div v-for="item in selectedProducts" :key="item.slug" class="compare-tray-item">
          <img :src="item.image" :alt="item.name" />
          <span><strong>{{ item.name }}</strong><small>{{ item.sizeLabel }}</small></span>
          <button type="button" :aria-label="`Bỏ ${item.name} khỏi so sánh`" @click="toggle(item.slug)"><font-awesome-icon icon="xmark" aria-hidden="true" /></button>
        </div>
      </div>
      <div class="compare-tray-actions"><button type="button" class="compare-clear" @click="clear">XÓA TẤT CẢ</button><RouterLink class="compare-open" to="/so-sanh">XEM SO SÁNH <font-awesome-icon icon="arrow-right" aria-hidden="true" /></RouterLink></div>
    </aside>
  </Transition>
</template>
