<script setup lang="ts">
import { computed, nextTick, ref } from 'vue';
import { useRoute } from 'vue-router';
import PageHero from '../components/PageHero.vue';
import ProductGrid from '../components/ProductGrid.vue';
import FilterSelect from '../components/FilterSelect.vue';
import { collections, products } from '../data';
import type { ProductItem } from '../types';

const route = useRoute();
const inventory: ProductItem[] = products;
const category = ref(String(route.query.category || ''));
const size = ref(String(route.query.size || ''));
const surface = ref(String(route.query.surface || ''));
const pattern = ref(String(route.query.pattern || ''));
const search = ref('');
const sort = ref('featured');
const filtersOpen = ref(false);
const listingSection = ref<HTMLElement | null>(null);

// Collection titles are written in capitals ("GẠCH LÁT NỀN"); show them as "Gạch lát nền".
function sentenceCase(value: string) {
  const lower = value.toLocaleLowerCase('vi');
  return lower.charAt(0).toLocaleUpperCase('vi') + lower.slice(1);
}

const categories = [
  { title: 'Tất cả sản phẩm', value: '', image: collections[0].image },
  ...collections.map((item) => ({ title: item.title.replace('GẠCH ', ''), value: sentenceCase(item.title), image: item.image })),
];
const sizes = computed(() => [...new Set(inventory.map((product) => product.sizeLabel).filter(Boolean))] as string[]);
// Only offer surfaces that products actually have, so the filter never leads to an empty list.
const surfaces = computed(() => [...new Set(inventory.map((product) => product.surfaceType).filter(Boolean))] as string[]);
const patterns = computed(() => [...new Set(inventory.map((product) => product.patternType).filter(Boolean))] as string[]);
const filtered = computed(() => {
  const query = search.value.trim().toLocaleLowerCase('vi');
  const result = inventory.filter((product) =>
    (!category.value || product.categoryLabel?.toLocaleLowerCase('vi') === category.value.toLocaleLowerCase('vi')) &&
    (!size.value || product.sizeLabel === size.value) &&
    (!surface.value || !surfaces.value.length || (product.surfaceType || '').toLocaleLowerCase('vi').includes(surface.value.toLocaleLowerCase('vi'))) &&
    (!pattern.value || (product.patternType || '').toLocaleLowerCase('vi').includes(pattern.value.toLocaleLowerCase('vi'))) &&
    (!query || `${product.name} ${product.sku} ${product.patternType} ${product.categoryLabel}`.toLocaleLowerCase('vi').includes(query)),
  );
  if (sort.value === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
  if (sort.value === 'size') result.sort((a, b) => (a.sizeLabel || '').localeCompare(b.sizeLabel || '', 'vi', { numeric: true }));
  return result;
});
const activeCount = computed(() => [category.value, size.value, surface.value, pattern.value, search.value].filter(Boolean).length);
function resetFilters() { category.value = ''; size.value = ''; surface.value = ''; pattern.value = ''; search.value = ''; sort.value = 'featured'; }
function selectCategory(value: string) {
  category.value = value;
  filtersOpen.value = false;
  nextTick(() => listingSection.value?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
</script>

<template>
  <main class="catalog-page">
    <PageHero title="BỘ SƯU TẬP GẠCH ỐP LÁT" eyebrow="VẬT LIỆU CHO KHÔNG GIAN SỐNG" description="Khám phá những bề mặt gạch được Hoàng Nhân tuyển chọn cho từng phong cách kiến trúc — từ sắc đá tự nhiên đến vân gỗ ấm áp." breadcrumb="SẢN PHẨM" />

    <section class="catalog-intro">
      <div><p class="eyebrow">CHỌN ĐÚNG VẬT LIỆU</p><h2>Mỗi bề mặt mở ra<br/><i>một cách sống riêng.</i></h2></div>
      <p>Tìm mẫu theo khu vực sử dụng, kích thước và hiệu ứng bề mặt. Nếu bạn đã có bản vẽ hoặc hình ảnh không gian, đội ngũ Hoàng Nhân có thể hỗ trợ phối mẫu và tính định mức.</p>
      <a href="tel:0934219292" class="catalog-call"><span>TƯ VẤN CHỌN GẠCH</span><b>0934 219 292 <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true"/></b></a>
    </section>

    <section class="catalog-categories" aria-label="Danh mục gạch">
      <button v-for="item in categories" :key="item.title" class="category-tile" :class="{ active: category === item.value }" :aria-pressed="category === item.value" @click="selectCategory(item.value)">
        <img :src="item.image" alt="" loading="lazy"/><span>{{ item.title }}</span><font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true"/>
      </button>
    </section>

    <section id="product-listing" ref="listingSection" class="catalog-listing">
      <div class="catalog-listing-heading"><div><p class="eyebrow">DANH MỤC VẬT LIỆU</p><h2>Mẫu gạch tuyển chọn</h2></div><p>Chọn một mẫu để xem thông tin và yêu cầu báo giá.</p></div>
      <div class="catalog-toolbar">
        <label class="catalog-search"><font-awesome-icon class="ui-icon" icon="magnifying-glass" aria-hidden="true"/><input v-model="search" type="search" placeholder="Tìm tên gạch, mã sản phẩm…" aria-label="Tìm sản phẩm"/></label>
        <button class="filter-toggle" @click="filtersOpen = !filtersOpen"><font-awesome-icon class="ui-icon" icon="sliders" aria-hidden="true"/> Bộ lọc <span v-if="activeCount">{{ activeCount }}</span></button>
        <div class="catalog-sort"><span>SẮP XẾP</span><FilterSelect v-model="sort" label="Sắp xếp" :options="[{ value: 'featured', label: 'Nổi bật' }, { value: 'name', label: 'Tên A–Z' }, { value: 'size', label: 'Kích thước' }]" /></div>
      </div>

      <div class="catalog-layout">
        <aside class="catalog-filters" :class="{ open: filtersOpen }">
          <div class="filter-title"><h3>BỘ LỌC</h3><button v-if="activeCount" @click="resetFilters">Xóa tất cả</button></div>
          <div class="catalog-filter-field"><span>Loại gạch</span><FilterSelect v-model="category" label="Loại gạch" :options="[{ value: '', label: 'Tất cả loại gạch' }, ...categories.slice(1).map((item) => ({ value: item.value, label: item.value }))]" /></div>
          <div class="catalog-filter-field"><span>Kích thước</span><FilterSelect v-model="size" label="Kích thước" :options="[{ value: '', label: 'Tất cả kích thước' }, ...sizes.map((item) => ({ value: item, label: `${item} cm` }))]" /></div>
          <div v-if="surfaces.length" class="catalog-filter-field"><span>Bề mặt</span><FilterSelect v-model="surface" label="Bề mặt" :options="[{ value: '', label: 'Tất cả bề mặt' }, ...surfaces.map((item) => ({ value: item, label: item }))]" /></div>
          <div class="catalog-filter-field"><span>Hệ vân</span><FilterSelect v-model="pattern" label="Hệ vân" :options="[{ value: '', label: 'Tất cả hệ vân' }, ...patterns.map((item) => ({ value: item, label: item }))]" /></div>
          <button class="filter-reset" @click="resetFilters">ĐẶT LẠI BỘ LỌC</button>
        </aside>

        <div class="catalog-results">
          <div class="result-summary"><span>Hiển thị <b>{{ filtered.length }}</b> / {{ products.length }} sản phẩm</span><span v-if="category">{{ category }}</span></div>
          <ProductGrid v-if="filtered.length" :products="filtered"/>
          <div v-else class="catalog-empty"><font-awesome-icon class="ui-icon" icon="magnifying-glass" aria-hidden="true"/><h3>Chưa tìm thấy mẫu phù hợp</h3><p>Thử đổi từ khóa hoặc bỏ bớt một vài tiêu chí lọc.</p><button class="button button-dark" @click="resetFilters">XÓA BỘ LỌC</button></div>
        </div>
      </div>
    </section>

    <section class="catalog-advice"><div><p class="eyebrow">CẦN HỖ TRỢ LỰA CHỌN?</p><h2>Mang bản vẽ của bạn,<br/>Hoàng Nhân cùng bạn chọn mẫu.</h2></div><RouterLink class="button button-dark" to="/lien-he">NHẬN TƯ VẤN <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true"/></RouterLink></section>
  </main>
</template>
