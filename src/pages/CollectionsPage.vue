<script setup lang="ts">
import PageHero from '../components/PageHero.vue';
import { collections } from '../data';
</script>

<template>
  <main class="collections-page">
    <PageHero
      title="BỘ SƯU TẬP"
      eyebrow="VẬT LIỆU ĐƯỢC TUYỂN CHỌN"
      description="Khám phá những sắc thái và bề mặt dành cho không gian sống."
    />

    <section class="collection-archive" aria-labelledby="collection-archive-title">
      <div class="archive-heading">
        <div>
          <p class="eyebrow">CHỌN THEO CẢM HỨNG</p>
          <h2 id="collection-archive-title">Tìm chất liệu<br /><em>kể câu chuyện của bạn.</em></h2>
        </div>
        <p class="collection-archive-note">Từ bề mặt tự nhiên đến điểm nhấn giàu cá tính, mỗi bộ sưu tập mở ra một hướng hoàn thiện không gian riêng.</p>
      </div>

      <div class="collection-archive-grid">
        <RouterLink
          v-for="(collection, index) in collections"
          :key="collection.slug"
          class="collection-archive-card"
          :class="`collection-archive-card--${index + 1}`"
          :to="`/bo-suu-tap/${collection.slug}`"
        >
          <span class="collection-archive-image"><img :src="collection.image" :alt="collection.title" loading="lazy" /></span>
          <span class="collection-archive-shade"></span>
          <span class="collection-archive-index">0{{ index + 1 }} <i></i> 0{{ collections.length }}</span>
          <span class="collection-archive-caption">
            <small>HOÀNG NHÂN COLLECTION</small>
            <strong>{{ collection.title }}</strong>
            <span class="collection-archive-action">KHÁM PHÁ BỘ SƯU TẬP <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></span>
          </span>
          <span class="collection-archive-arrow"><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></span>
        </RouterLink>
      </div>

      <div class="collection-archive-footer">
        <span>CHỌN BỀ MẶT PHÙ HỢP VỚI CÔNG NĂNG VÀ PHONG CÁCH CỦA BẠN</span>
        <RouterLink to="/lien-he">NHẬN TƯ VẤN PHỐI MẪU <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink>
      </div>
    </section>
  </main>
</template>
