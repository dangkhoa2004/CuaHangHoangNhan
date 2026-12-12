<script setup lang="ts">
import PageHero from '../components/PageHero.vue';
import { hero } from '../data';
</script>

<template>
  <main class="showroom-page">
    <PageHero
      title="HOÀNG NHÂN SHOWROOM"
      eyebrow="TRẢI NGHIỆM VẬT LIỆU"
      description="Chạm vào bề mặt, kết hợp sắc độ và khám phá cách vật liệu thay đổi không gian."
    />

    <section class="showroom-experience" aria-labelledby="showroom-experience-title">
      <div class="showroom-experience-heading">
        <div>
          <p class="eyebrow">CHỌN GẠCH BẰNG TRẢI NGHIỆM THẬT</p>
          <h2 id="showroom-experience-title">Một chất liệu.<br /><em>Muôn cách cảm nhận.</em></h2>
        </div>
        <div class="showroom-experience-aside">
          <p>Tại showroom Hoàng Nhân, bạn có thể trực tiếp quan sát sắc độ, cảm nhận bề mặt và nhận tư vấn phối vật liệu cho công trình.</p>
          <RouterLink class="showroom-discover-link" to="/san-pham">KHÁM PHÁ SẢN PHẨM <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink>
        </div>
      </div>

      <div class="showroom-gallery">
        <figure
          v-for="(image, index) in hero"
          :key="image.label"
          class="showroom-card"
          :class="`showroom-card--${index + 1}`"
        >
          <span class="showroom-image-frame"><img :src="image.image" :alt="`${image.label} — ${image.title}`" loading="lazy" /></span>
          <figcaption>
            <span>{{ String(index + 1).padStart(2, '0') }} <i></i> {{ image.label }}</span>
            <h3>{{ image.title }}</h3>
          </figcaption>
        </figure>
      </div>

      <div class="showroom-visit-card">
        <div class="showroom-visit-copy">
          <p class="eyebrow">MỜI BẠN GHÉ THĂM</p>
          <h3>Hãy mang ý tưởng<br />của bạn đến showroom.</h3>
          <p>Đội ngũ Hoàng Nhân sẽ cùng bạn xem mẫu, phối màu và lựa chọn quy cách phù hợp với không gian.</p>
        </div>
        <div class="showroom-visit-details">
          <div class="showroom-visit-address">
            <font-awesome-icon class="ui-icon" icon="location-dot" aria-hidden="true" />
            <span><small>ĐỊA CHỈ SHOWROOM</small><strong>Đại Lộc 5, Đại Hợp, Kiến Thụy,<br />TP. Hải Phòng</strong></span>
          </div>
          <div class="showroom-visit-actions">
            <a class="button button-light" href="https://maps.app.goo.gl/TqEg57ARusxQWsiJ6" target="_blank" rel="noopener noreferrer">CHỈ ĐƯỜNG <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></a>
            <RouterLink class="showroom-call-link" to="/lien-he">ĐẶT LỊCH TƯ VẤN <font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink>
          </div>
        </div>
        <span class="showroom-visit-number" aria-hidden="true">HN</span>
      </div>
    </section>
  </main>
</template>
