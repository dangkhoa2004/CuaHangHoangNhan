<script setup lang="ts">
import { computed, ref } from 'vue';
import { products } from '../data';
import { useCompare, MAX_COMPARE_PRODUCTS } from '../lib/compare';

const { selectedProducts, count, toggle, clear } = useCompare();
const differencesOnly = ref(false);
const specs = [
  { label: 'Mã sản phẩm', value: (item: (typeof products)[number]) => item.sku || 'Chưa cập nhật' },
  { label: 'Loại gạch', value: (item: (typeof products)[number]) => item.categoryLabel || 'Chưa cập nhật' },
  { label: 'Kích thước', value: (item: (typeof products)[number]) => item.sizeLabel ? `${item.sizeLabel} cm` : 'Chưa cập nhật' },
  { label: 'Hệ vân', value: (item: (typeof products)[number]) => item.patternType || 'Chưa cập nhật' },
  { label: 'Bề mặt', value: (item: (typeof products)[number]) => item.surfaceType || 'Chưa cập nhật' },
  { label: 'Xuất xứ', value: (item: (typeof products)[number]) => item.origin || 'Chưa cập nhật' },
  { label: 'Định mức đóng gói', value: (item: (typeof products)[number]) => item.boxCoverage ? `${item.boxCoverage} m² / thùng` : 'Liên hệ xác nhận' },
  { label: 'Giá bán', value: (item: (typeof products)[number]) => item.price || 'Liên hệ báo giá' },
];
const visibleSpecs = computed(() => differencesOnly.value && count.value >= 2
  ? specs.filter((spec) => new Set(selectedProducts.value.map(spec.value)).size > 1)
  : specs);
const suggestions = computed(() => products.filter((item) => !selectedProducts.value.some((selected) => selected.slug === item.slug)).slice(0, 4));
</script>

<template>
  <main class="compare-page">
    <div class="compare-intro"><p class="eyebrow">CHỌN VẬT LIỆU PHÙ HỢP</p><h1>So sánh <em>sản phẩm</em></h1><p>Đặt tối đa {{ MAX_COMPARE_PRODUCTS }} mẫu gạch cạnh nhau để xem kích thước, hệ vân và thông tin kỹ thuật trước khi quyết định.</p></div>
    <section class="compare-content" aria-label="Bảng so sánh sản phẩm">
      <div v-if="count" class="compare-toolbar"><p>Đã chọn <strong>{{ count }}/{{ MAX_COMPARE_PRODUCTS }}</strong> sản phẩm<span v-if="count < 2"> · Chọn thêm một mẫu để đối chiếu.</span></p><div><label v-if="count > 1" class="compare-diff-toggle"><input v-model="differencesOnly" type="checkbox" /> Chỉ xem điểm khác</label><button type="button" @click="clear">Xóa tất cả</button></div></div>
      <div v-if="count" class="compare-table-scroll" tabindex="0" aria-label="Cuộn ngang để xem bảng so sánh">
        <table class="compare-table">
          <thead><tr><th scope="col"><span>THÔNG SỐ</span><small>Đối chiếu từng lựa chọn</small></th><th v-for="item in selectedProducts" :key="item.slug" scope="col"><div class="compare-column-head"><RouterLink :to="`/san-pham/${item.slug}`"><img :src="item.image" :alt="`Mẫu ${item.name}`" /><span>{{ item.name }}</span></RouterLink><button type="button" :aria-label="`Bỏ ${item.name} khỏi so sánh`" @click="toggle(item.slug)"><font-awesome-icon icon="xmark" aria-hidden="true" /></button></div></th></tr></thead>
          <tbody><tr v-for="spec in visibleSpecs" :key="spec.label"><th scope="row">{{ spec.label }}</th><td v-for="item in selectedProducts" :key="item.slug">{{ spec.value(item) }}</td></tr></tbody>
          <tfoot><tr><th scope="row">TƯ VẤN &amp; BÁO GIÁ</th><td v-for="item in selectedProducts" :key="item.slug"><a href="tel:0934219292">HỎI VỀ MẪU NÀY <font-awesome-icon icon="arrow-up-right-from-square" aria-hidden="true" /></a></td></tr></tfoot>
        </table>
        <p v-if="!visibleSpecs.length" class="compare-identical">Các thông số hiện có của những mẫu đã chọn đều giống nhau.</p>
      </div>
      <div v-else class="compare-empty"><font-awesome-icon icon="scale-balanced" aria-hidden="true" /><h2>Chưa có sản phẩm để so sánh</h2><p>Chọn mẫu gạch từ danh mục hoặc xem gợi ý bên dưới để bắt đầu.</p><RouterLink class="button button-dark" to="/san-pham">KHÁM PHÁ SẢN PHẨM <font-awesome-icon icon="arrow-right" aria-hidden="true" /></RouterLink></div>
      <div v-if="suggestions.length" class="compare-suggestions"><div><p class="eyebrow">GỢI Ý CHO BẠN</p><h2>{{ count ? 'Thêm mẫu để đối chiếu' : 'Mẫu gạch tuyển chọn' }}</h2></div><div class="compare-suggestion-grid"><article v-for="item in suggestions" :key="item.slug"><RouterLink :to="`/san-pham/${item.slug}`"><img :src="item.image" :alt="item.name" /><strong>{{ item.name }}</strong><span>{{ item.sku }} · {{ item.sizeLabel }}</span></RouterLink><button type="button" :disabled="count >= MAX_COMPARE_PRODUCTS" @click="toggle(item.slug)"><font-awesome-icon icon="scale-balanced" aria-hidden="true" /> THÊM SO SÁNH</button></article></div></div>
    </section>
  </main>
</template>
