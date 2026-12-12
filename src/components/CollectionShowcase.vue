<script setup
    lang="ts">    import type { CollectionItem } from '../types'; defineProps<{ items: CollectionItem[] }>();</script>
<template>
    <section class="collections section-dark">
        <div class="section-heading dark-heading">
            <p class="eyebrow">CHỌN THEO CẢM HỨNG</p>
            <h2>BỘ SƯU TẬP</h2>
            <p>Những bề mặt kể câu chuyện của riêng bạn.</p>
        </div>
        <div class="collection-slider" role="region" aria-label="Vuốt ngang để xem các bộ sưu tập" tabindex="0">
            <article v-for="(item, i) in items" :key="item.slug" class="collection-row">
                <div class="collection-meta"><span>0{{ i + 1 }} / 0{{ items.length }}</span><small>BỘ SƯU TẬP</small>
                    <h3>{{ item.title }}</h3>
                    <RouterLink :to="`/bo-suu-tap/${item.slug}`">KHÁM PHÁ <b><font-awesome-icon class="ui-icon" icon="arrow-up-right-from-square" aria-hidden="true" /></b></RouterLink>
                </div>
                <RouterLink class="collection-image" :to="`/bo-suu-tap/${item.slug}`"><img :src="item.image"
                        :alt="item.title" loading="lazy" /><span class="slide-count">0{{ i + 1 }} — 0{{ items.length }}</span></RouterLink>
                <div class="collection-next"><span>Tiếp theo</span><b>{{ items[(i + 1) % items.length]?.title }}</b>
                    <RouterLink :to="`/bo-suu-tap/${items[(i + 1) % items.length]?.slug}`" :aria-label="`Xem bộ sưu tập ${items[(i + 1) % items.length]?.title}`"><font-awesome-icon class="ui-icon" icon="arrow-right" aria-hidden="true" /></RouterLink>
                </div>
            </article>
        </div>
    </section>
</template>
