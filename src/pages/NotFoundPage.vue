<script setup lang="ts">
import PageHero from '../components/PageHero.vue';
</script>

<template>
  <main>
    <PageHero title="KHÔNG TÌM THẤY TRANG" eyebrow="LỖI 404" description="Trang bạn tìm không tồn tại hoặc đã được chuyển đi. Bạn có thể xem các mẫu gạch hoặc liên hệ để được tư vấn." />
    <section class="content-area not-found-actions">
      <RouterLink class="button button-dark" to="/san-pham">XEM SẢN PHẨM <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink>
      <RouterLink class="button" to="/">VỀ TRANG CHỦ</RouterLink>
      <RouterLink class="button" to="/lien-he">LIÊN HỆ TƯ VẤN</RouterLink>
    </section>
  </main>
</template>
