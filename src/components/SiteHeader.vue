<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { RouterLink, useRoute } from 'vue-router';
import { computed } from 'vue';
import { products } from '../data';
const route = useRoute();
// Show the anti-slip shortcut only once products have surface data to match it.
const hasAntiSlip = products.some((product) => product.surfaceType?.toLocaleLowerCase('vi').includes('nhám'));
const assetBase = import.meta.env.BASE_URL;
const solidHeader = computed(() => route.path.startsWith('/san-pham/'));
const scrolled = ref(false);
const menuOpen = ref(false);
const update = () => { scrolled.value = window.scrollY > 32; };
onMounted(() => window.addEventListener('scroll', update, { passive: true }));
watch(menuOpen, (open) => document.documentElement.classList.toggle('mobile-menu-open', open));
watch(() => route.fullPath, () => { menuOpen.value = false; });
onUnmounted(() => {
  window.removeEventListener('scroll', update);
  document.documentElement.classList.remove('mobile-menu-open');
});
</script>

<template>
  <div class="utility"><RouterLink to="/catalog">CATALOG</RouterLink><a class="utility-phone" href="tel:0934219292">HOTLINE <b>0934 219 292</b></a><RouterLink to="/san-pham" aria-label="Tìm kiếm"><font-awesome-icon class="ui-icon" icon="magnifying-glass" aria-hidden="true" /></RouterLink><RouterLink to="/lien-he">BÁO GIÁ <font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></RouterLink></div>
  <header class="site-header" :class="{ scrolled, solid: solidHeader, 'menu-open': menuOpen }" @keydown.esc="menuOpen = false">
    <RouterLink class="brand-lockup" to="/" aria-label="Gạch men Hoàng Nhân trang chủ"><img :src="`${assetBase}img/logo_hoangnhan_transparent.png`" alt="" /><span class="brand-lockup-copy"><strong>HOÀNG NHÂN</strong><small>GẠCH MEN &amp; VẬT LIỆU XÂY DỰNG</small></span></RouterLink>
    <button class="menu-toggle" :aria-label="menuOpen ? 'Đóng menu' : 'Mở menu'" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen"><font-awesome-icon class="ui-icon" :icon="menuOpen ? 'xmark' : 'bars'" aria-hidden="true" /></button>
    <nav class="main-nav" :class="{ open: menuOpen }" aria-label="Điều hướng chính">
      <RouterLink to="/" @click="menuOpen = false">TRANG CHỦ</RouterLink>
      <div class="nav-products"><RouterLink to="/san-pham" @click="menuOpen = false">SẢN PHẨM</RouterLink><div class="mega"><strong>KHÁM PHÁ SẢN PHẨM</strong><RouterLink to="/san-pham">Tất cả sản phẩm</RouterLink><RouterLink to="/san-pham?size=60x120">Gạch khổ lớn</RouterLink><RouterLink to="/san-pham?pattern=Marble">Vân đá Marble</RouterLink><RouterLink v-if="hasAntiSlip" to="/san-pham?surface=Nhám">Bề mặt chống trơn</RouterLink></div></div>
      <RouterLink to="/bo-suu-tap" @click="menuOpen = false">BỘ SƯU TẬP</RouterLink><RouterLink to="/du-an" @click="menuOpen = false">DỰ ÁN</RouterLink><RouterLink to="/blog" @click="menuOpen = false">BLOG</RouterLink><RouterLink to="/showroom" @click="menuOpen = false">SHOWROOM</RouterLink><RouterLink to="/lien-he" @click="menuOpen = false">LIÊN HỆ</RouterLink>
    </nav>
  </header>
</template>
