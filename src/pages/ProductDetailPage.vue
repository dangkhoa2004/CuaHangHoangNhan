<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import ProductGrid from '../components/ProductGrid.vue';
import { products } from '../data';
import type { ProductItem } from '../types';

const route = useRoute();
const product = computed<ProductItem>(() => products.find((item) => item.slug === route.params.slug) || products[0]);
const area = ref<number | null>(null);
const wastePercent = ref(5);
// Common box coverage (m² per box) by tile size. These are reference values;
// set boxCoverage on a product in data.ts to use the figure printed on its box.
const defaultBoxCoverage: Record<string, number> = { '30x60': 1.44, '60x60': 1.44, '60x120': 1.44, '80x80': 1.92, '120x120': 2.88 };
const tileArea = computed(() => {
  const match = product.value.sizeLabel?.match(/^(\d+(?:[.,]\d+)?)\s*x\s*(\d+(?:[.,]\d+)?)$/i);
  if (!match) return null;
  return (Number(match[1].replace(',', '.')) * Number(match[2].replace(',', '.'))) / 10000;
});
const coveragePerBox = computed(() => product.value.boxCoverage ?? defaultBoxCoverage[product.value.sizeLabel || ''] ?? null);
// Area to order, including the extra for cuts and breakage.
const areaWithWaste = computed(() => area.value && area.value > 0 ? area.value * (1 + wastePercent.value / 100) : null);
const tiles = computed(() => areaWithWaste.value && tileArea.value ? Math.ceil(areaWithWaste.value / tileArea.value - 1e-9) : null);
const boxes = computed(() => areaWithWaste.value && coveragePerBox.value ? Math.ceil(areaWithWaste.value / coveragePerBox.value - 1e-9) : null);
const surfaceLabel = computed(() => product.value.surfaceType || 'Đang cập nhật');
const originLabel = computed(() => product.value.origin || 'Chọn lọc quốc tế');
const application = computed(() => {
  const recommendations: Record<string, string> = {
    'Gạch lát nền': 'Phòng khách, phòng ngủ, khu vực sinh hoạt chung và các không gian cần sự liền mạch.',
    'Gạch ốp tường': 'Mảng tường điểm nhấn, khu vực bếp, phòng tắm và những vị trí cần tạo chiều sâu thị giác.',
    'Gạch lát sân': 'Lối đi, hiên nhà và khu vực ngoài trời; cần đối chiếu bề mặt thực tế với điều kiện sử dụng.',
    'Gạch trang trí': 'Mảng nhấn, vách trang trí và các chi tiết cần tạo cá tính riêng cho không gian.',
  };
  return recommendations[product.value.categoryLabel || ''] || 'Trao đổi với chuyên viên để chọn khu vực sử dụng phù hợp với mẫu gạch.';
});
const relatedProducts = computed(() => products
  .filter((item) => item.slug !== product.value.slug && (item.categoryLabel === product.value.categoryLabel || item.patternType === product.value.patternType))
  .slice(0, 3));
const extraSpecs = computed(() => Object.entries(product.value.specsJson || {}));

function adjustArea(amount: number) {
  area.value = Math.max(0, Math.round(((area.value || 0) + amount) * 10) / 10);
}

watch(() => route.params.slug, () => { area.value = null; });
</script>

<template>
  <main class="product-detail-page">
    <section class="product-detail-top">
      <div class="breadcrumbs"><RouterLink to="/">TRANG CHỦ</RouterLink>　/　<RouterLink to="/san-pham">SẢN PHẨM</RouterLink>　/　{{ product.name }}</div>

      <div class="detail-grid">
        <figure class="detail-media">
          <img class="detail-image" :src="product.image" :alt="`Phối cảnh tham khảo mẫu gạch ${product.name}`" />
          <figcaption><span>{{ product.sku }} <i></i> {{ product.categoryLabel }}</span><span>PHỐI CẢNH THAM KHẢO</span></figcaption>
        </figure>

        <div class="detail-copy">
          <p class="eyebrow">{{ product.sku }}　·　BỘ SƯU TẬP 2026</p>
          <h1>{{ product.name }}</h1>
          <p class="detail-lead">Bề mặt tuyển chọn với sắc độ tự nhiên, kiến tạo chiều sâu cho không gian sống hiện đại.</p>

          <div class="detail-category-tag"><span></span>{{ product.categoryLabel }}</div>
          <dl>
            <div><dt>KÍCH THƯỚC</dt><dd>{{ product.sizeLabel || 'Liên hệ tư vấn' }}</dd></div>
            <div><dt>HỆ VÂN</dt><dd>{{ product.patternType || 'Đang cập nhật' }}</dd></div>
            <div><dt>BỀ MẶT</dt><dd>{{ surfaceLabel }}</dd></div>
            <div><dt>XUẤT XỨ</dt><dd>{{ originLabel }}</dd></div>
          </dl>

          <div class="detail-price-note"><span>GIÁ SẢN PHẨM</span><p>Liên hệ để được tư vấn theo số lượng, quy cách đóng gói và tiến độ công trình.</p></div>
          <div class="detail-actions">
            <a class="button button-dark" href="tel:0934219292">NHẬN BÁO GIÁ <font-awesome-icon class="ui-icon" icon="phone" aria-hidden="true" /></a>
            <RouterLink class="button" to="/lien-he">ĐẶT LỊCH XEM MẪU</RouterLink>
          </div>

          <section class="area-calculator" aria-labelledby="area-calculator-title">
            <div class="area-calculator-heading"><span class="area-calculator-index">01</span><div><p class="eyebrow">CÔNG CỤ ƯỚC TÍNH</p><h2 id="area-calculator-title">Tính nhanh diện tích</h2></div></div>
            <p class="area-calculator-description">Nhập diện tích cần lát để tham khảo số viên và số thùng gạch.</p>
            <div class="area-input-control">
              <button type="button" aria-label="Giảm diện tích 0,1 m²" @click="adjustArea(-0.1)">−</button>
              <label for="floor-area"><span>DIỆN TÍCH SÀN</span><div><input id="floor-area" v-model.number="area" type="number" min="0" step="0.1" placeholder="0.0" /><b>m²</b></div></label>
              <button type="button" aria-label="Tăng diện tích 0,1 m²" @click="adjustArea(0.1)">+</button>
            </div>
            <label class="area-waste">HAO HỤT<select v-model.number="wastePercent"><option :value="5">5% · lát thẳng</option><option :value="10">10% · lát chéo, nhiều góc cắt</option><option :value="0">Không cộng hao hụt</option></select></label>
            <div class="area-result"><div><span>SỐ LƯỢNG THAM KHẢO</span><p v-if="coveragePerBox">Định mức tham khảo {{ coveragePerBox.toFixed(2) }} m² / thùng<template v-if="tiles"> · khoảng {{ tiles }} viên</template></p><p v-else>Quy cách thùng của khổ {{ product.sizeLabel || 'này' }}: liên hệ để xác nhận số viên mỗi thùng</p></div><strong v-if="coveragePerBox">{{ boxes ?? '—' }} <small>thùng</small></strong><strong v-else>{{ tiles ?? '—' }} <small>viên</small></strong></div>
            <p class="area-disclaimer">Kết quả tham khảo; vui lòng xác nhận định mức trên bao bì thực tế trước khi đặt hàng.</p>
          </section>
        </div>
      </div>
    </section>

    <section class="product-information" aria-labelledby="product-information-title">
      <div class="product-information-heading">
        <div><p class="eyebrow">CHI TIẾT SẢN PHẨM</p><h2 id="product-information-title">Lựa chọn vật liệu<br /><em>phù hợp với không gian.</em></h2></div>
        <p>Mỗi mẫu gạch cần được cân nhắc theo khu vực sử dụng, ánh sáng và tổng thể vật liệu trong công trình.</p>
      </div>

      <div class="product-information-grid">
        <article class="product-story-card">
          <span class="product-story-number">01 <i></i> GỢI Ý ỨNG DỤNG</span>
          <h3>{{ product.categoryLabel }}</h3>
          <p>{{ application }}</p>
          <p class="product-story-footnote">Nên xem mẫu thực tế dưới điều kiện ánh sáng gần với không gian lắp đặt.</p>
        </article>
        <article class="product-spec-card">
          <span class="product-story-number">02 <i></i> THÔNG TIN KỸ THUẬT</span>
          <dl>
            <div><dt>Mã sản phẩm</dt><dd>{{ product.sku || 'Đang cập nhật' }}</dd></div>
            <div><dt>Danh mục</dt><dd>{{ product.categoryLabel || 'Đang cập nhật' }}</dd></div>
            <div><dt>Kích thước</dt><dd>{{ product.sizeLabel || 'Liên hệ tư vấn' }}</dd></div>
            <div><dt>Hệ vân</dt><dd>{{ product.patternType || 'Đang cập nhật' }}</dd></div>
            <div><dt>Bề mặt</dt><dd>{{ surfaceLabel }}</dd></div>
            <div><dt>Xuất xứ</dt><dd>{{ originLabel }}</dd></div>
            <div v-for="[key, value] in extraSpecs" :key="key"><dt>{{ key }}</dt><dd>{{ value }}</dd></div>
          </dl>
        </article>
      </div>

      <div class="product-detail-cta"><span>CẦN KIỂM TRA MẪU, TỒN KHO HOẶC THÔNG SỐ ĐÓNG GÓI?</span><RouterLink to="/lien-he">TRAO ĐỔI VỚI CHUYÊN VIÊN <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink></div>
    </section>

    <section v-if="relatedProducts.length" class="related-products">
      <div class="related-products-heading"><div><p class="eyebrow">CÓ THỂ BẠN CŨNG QUAN TÂM</p><h2>Mẫu gạch cùng cảm hứng</h2></div><RouterLink to="/san-pham">XEM TẤT CẢ SẢN PHẨM <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink></div>
      <ProductGrid :products="relatedProducts" />
    </section>
  </main>
</template>
