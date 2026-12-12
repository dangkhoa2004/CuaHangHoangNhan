<script setup lang="ts">
import SectionHeading from './SectionHeading.vue';

const assetBase = import.meta.env.BASE_URL;

const suppliers = [
  { name: 'VIGLACERA', mark: 'V', logo: 'img/viglacera.webp' },
  { name: 'ĐỒNG TÂM', mark: 'ĐT', logo: 'img/dongtam.jpg' },
  { name: 'PRIME', mark: 'P' },
  { name: 'TASA', mark: 'T', logo: 'img/tasa.jpg' },
  { name: 'VITTO', mark: 'VT', logo: 'img/vitto.webp' },
  { name: 'CMC', mark: 'C' },
  { name: 'CATALAN', mark: 'CA', logo: 'img/catalan.jpg' },
  { name: 'Á MỸ', mark: 'ÁM', logo: 'img/amy.jpg' },
  { name: 'MIKADO', mark: 'M', logo: 'img/mikado.jpg' },
  { name: 'TAICERA', mark: 'TC', logo: 'img/taicera.png' },
  { name: 'THẠCH BÀN', mark: 'TB' },
  { name: 'EUROTILE', mark: 'E' },
  { name: 'TOKO', mark: 'TK', logo: 'img/toko.png' },
  { name: 'KOVA', mark: 'K', logo: 'img/kova.png' },
  { name: 'HUGE', mark: 'H', logo: 'img/huge.png' },
  { name: 'SECOIN', mark: 'S', logo: 'img/secoin.jpg' },
];
</script>

<template>
  <section class="stone-feature">
    <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2000&q=90" alt="Bề mặt đá khổ lớn" loading="lazy" />
    <div class="stone-caption"><span>01 / MATERIAL STUDY</span><p>THE BEAUTY<br />OF NATURAL STONE</p></div>
  </section>
  <section class="stats">
    <div><strong>1,000<span>+</span></strong><p>KHÁCH HÀNG TIN CHỌN</p></div>
    <div><strong>150<span>+</span></strong><p>DỰ ÁN ĐỒNG HÀNH</p></div>
    <div><strong>98<span>%</span></strong><p>KHÁCH HÀNG HÀI LÒNG</p></div>
  </section>
  <section class="partners section-pad">
    <SectionHeading eyebrow="GẠCH ỐP LÁT · VẬT LIỆU HOÀN THIỆN · THIẾT BỊ" title="ĐỐI TÁC THIẾT KẾ &amp; CUNG CẤP" />
    <div class="partner-grid">
      <div v-for="supplier in suppliers" :key="supplier.name" class="partner-card" :class="{ 'partner-card--logo': supplier.logo }" :aria-label="supplier.name">
        <img v-if="supplier.logo" class="partner-logo-image" :src="assetBase + supplier.logo" :alt="`Logo ${supplier.name}`" loading="lazy" />
        <template v-else>
        <font-awesome-icon class="partner-mark ui-icon" icon="layer-group" role="img" :aria-label="`Biểu trưng ${supplier.name}`" />
        <span>{{ supplier.name }}</span>
        </template>
      </div>
    </div>
    <div class="map-intro">
      <p class="eyebrow">MỜI BẠN GHÉ THĂM</p>
      <h3>SHOWROOM GẠCH MEN HOÀNG NHÂN</h3>
    </div>
    <div class="map-card">
      <div class="map-details">
        <p class="map-card-kicker"><span></span> THÔNG TIN SHOWROOM</p>
        <div class="map-info-row map-address-row">
          <font-awesome-icon class="ui-icon" icon="location-dot" aria-hidden="true" />
          <div><span class="map-info-label">ĐỊA CHỈ</span><address>Đại Lộc 5, Đại Hợp,<br />Kiến Thụy, TP. Hải Phòng</address></div>
        </div>
        <div class="map-phone-list">
          <a class="map-info-row" href="tel:0869032345">
            <font-awesome-icon class="ui-icon" icon="phone" aria-hidden="true" />
            <span><span class="map-info-label">HOTLINE 01</span><strong>0869 032 345</strong></span><i><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></i>
          </a>
          <a class="map-info-row" href="tel:0934219292">
            <font-awesome-icon class="ui-icon" icon="phone" aria-hidden="true" />
            <span><span class="map-info-label">HOTLINE 02</span><strong>0934 219 292</strong></span><i><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></i>
          </a>
        </div>
        <a class="button map-directions" href="https://maps.app.goo.gl/TqEg57ARusxQWsiJ6" target="_blank" rel="noopener noreferrer">MỞ GOOGLE MAPS <span><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></span></a>
      </div>
      <div class="map-preview">
        <iframe title="Bản đồ vị trí Showroom Gạch men Hoàng Nhân tại Đại Hợp, Kiến Thụy, Hải Phòng" src="https://maps.google.com/maps?q=Đại%20Lộc%205%2C%20Đại%20Hợp%2C%20Kiến%20Thụy%2C%20Hải%20Phòng&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen />
      </div>
    </div>
  </section>
</template>
